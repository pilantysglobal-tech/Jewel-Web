"use client";

import { useEffect, useState } from "react";
import { diamondTypes, puritiesByMetal } from "../../lib/product-options";
import { calcTotalPriceINR } from "../../utils/pricing";

const numberFields = {
  grossWeight: "Gross weight (g)",
  netWeight: "Net weight (g)",
  diamondWeight: "Diamond weight (ct)",
  metalPrice: "Metal price (INR)",
  makingCharges: "Making charges (INR)",
  diamondPrice: "Diamond price (INR)",
};
const editable = ["productName", "description", "status", "metal", "purity", "color", "sizes", "diamondType", "amountINR", ...Object.keys(numberFields)];
const fieldValue = (product, key) => key === "sizes" ? product.sizes?.join(", ") ?? "" : product[key] ?? "";
const inputClass = "w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-stone-900";
const buttonClass = "rounded-md border border-stone-300 px-4 py-2 disabled:opacity-50";
const primaryClass = "rounded-md bg-stone-900 px-4 py-2 text-white disabled:opacity-50";

async function adminRequest(path, options = {}) {
  const result = await fetch(`/api/admin/${path}`, {
    ...options,
    headers: {
      ...(options.body && { "Content-Type": "application/json" }),
    },
    cache: "no-store",
  });
  const data = await result.json();
  if (!result.ok) throw new Error(data.error || "The request failed.");
  return data;
}

export default function ProductEditor() {
  const [signedIn, setSignedIn] = useState(undefined);
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [revision, setRevision] = useState(0);
  const [list, setList] = useState(null);
  const [selected, setSelected] = useState(null);
  const [draft, setDraft] = useState({});
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    adminRequest("session", { signal: controller.signal })
      .then(result => setSignedIn(result.signedIn))
      .catch(() => {
        if (!controller.signal.aborted) setSignedIn(false);
      });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!signedIn) return;
    const controller = new AbortController();
    const params = new URLSearchParams({ q: query, page: String(page) });
    setLoading(true);
    setError("");
    adminRequest(`products?${params}`, { signal: controller.signal })
      .then(setList)
      .catch(err => {
        if (!controller.signal.aborted) {
          setList(null);
          setError(err.message);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [signedIn, query, page, revision]);

  function selectProduct(product) {
    setSelected(product);
    setDraft(Object.fromEntries(editable.map(key => [key, fieldValue(product, key)])));
    setMessage("");
    setError("");
  }

  async function signIn(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const password = new FormData(form).get("password");
    setSigningIn(true);
    setError("");
    try {
      await adminRequest("session", { method: "POST", body: JSON.stringify({ password }) });
      form.reset();
      setSignedIn(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setSigningIn(false);
    }
  }

  async function signOut() {
    try {
      await adminRequest("session", { method: "DELETE" });
      setSignedIn(false);
      setList(null);
      setSelected(null);
      setError("");
      setMessage("");
    } catch (err) {
      setError(err.message);
    }
  }

  async function save(event) {
    event.preventDefault();
    const changes = {};
    for (const key of editable) {
      if (draft[key] === fieldValue(selected, key)) continue;
      if (key === "sizes") {
        changes[key] = draft[key].trim() ? draft[key].split(",").map(size => size.trim()).filter(Boolean) : null;
      } else if (key === "diamondType" || key === "amountINR") {
        changes[key] = draft[key] === "" ? null : key === "amountINR" ? Number(draft[key]) : draft[key];
      } else {
        changes[key] = Object.hasOwn(numberFields, key) && draft[key] !== "" ? Number(draft[key]) : draft[key];
      }
    }
    if ("metal" in changes || "purity" in changes) {
      changes.metal = draft.metal;
      changes.purity = draft.purity;
    }
    if (!Object.keys(changes).length) {
      setError("");
      setMessage("There are no changes to save.");
      return;
    }
    setSaving(true);
    setMessage("");
    setError("");
    try {
      const { product } = await adminRequest("products", {
        method: "PATCH",
        body: JSON.stringify({ id: selected._id, updatedAt: selected.updatedAt, changes }),
      });
      selectProduct(product);
      setList(current => current && {
        ...current,
        products: current.products.map(row => row._id === product._id ? product : row),
      });
      setMessage("Product saved.");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  function changeField(event) {
    const { name, value } = event.target;
    setDraft(current => ({ ...current, [name]: value, ...(name === "metal" && { purity: "" }) }));
  }

  return (
    <main className="mx-auto min-h-[55vh] max-w-6xl space-y-6 px-4 py-12 text-stone-900">
      <h1 className="text-3xl font-semibold">Product admin</h1>
      {signedIn === undefined && <p role="status">Checking sign-in…</p>}
      {signedIn === false && (
        <form className="max-w-sm space-y-3" onSubmit={signIn}>
          <label className="block">Admin password
            <input className={inputClass} type="password" name="password" autoComplete="current-password" required maxLength={512} />
          </label>
          <button className={primaryClass} disabled={signingIn}>{signingIn ? "Signing in?" : "Sign in"}</button>
        </form>
      )}
      {signedIn && (
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" className={buttonClass} disabled={saving} onClick={signOut}>Sign out</button>
          <button type="button" className={buttonClass} disabled={saving || loading}
            onClick={() => { setSelected(null); setRevision(value => value + 1); }}>Reload products</button>
        </div>
      )}
      {error && <p role="alert" className="text-red-700">{error}</p>}
      {message && <p role="status" className="text-green-800">{message}</p>}
      {loading && signedIn && <p role="status">Loading products…</p>}
      {signedIn && list && (
        <div className="grid items-start gap-8 lg:grid-cols-2">
          <section className="space-y-4" aria-label="Product list">
            <form className="flex items-end gap-2" onSubmit={event => {
              event.preventDefault();
              setPage(1);
              setQuery(search.trim());
            }}>
              <label className="flex-1">Search by name or SKU
                <input className={inputClass} type="search" value={search} maxLength={100}
                  onChange={event => setSearch(event.target.value)} />
              </label>
              <button className={primaryClass} disabled={loading || saving}>Search</button>
            </form>
            <ul className="divide-y divide-stone-200 rounded-md border border-stone-200 bg-white">
              {list.products.map(product => (
                <li key={product._id}>
                  <button type="button" aria-pressed={selected?._id === product._id} disabled={saving || loading}
                    className="w-full px-3 py-2 text-left hover:bg-stone-100 aria-pressed:bg-stone-100"
                    onClick={() => selectProduct(product)}>
                    <span className="block font-medium">{product.productName}</span>
                    <span className="text-sm text-stone-600">{[product.itemNo, product.purity, product.category, product.status].filter(Boolean).join(" · ")}</span>
                  </button>
                </li>
              ))}
            </ul>
            {!list.products.length && <p>No matching products.</p>}
            <div className="flex items-center gap-3">
              <button type="button" className={buttonClass} disabled={page === 1 || loading || saving}
                onClick={() => setPage(value => value - 1)}>Previous</button>
              <span>Page {page}</span>
              <button type="button" className={buttonClass} disabled={!list.hasMore || loading || saving}
                onClick={() => setPage(value => value + 1)}>Next</button>
            </div>
          </section>
          {selected && (
            <form onSubmit={save} className="rounded-lg border border-stone-200 bg-white p-5">
              <fieldset disabled={saving} className="space-y-4">
                <legend className="mb-3 text-lg font-semibold">{selected.itemNo} · {selected.purity}</legend>
                <label className="block">Product name
                  <input className={inputClass} name="productName" value={draft.productName} onChange={changeField} maxLength={200} />
                </label>
                <label className="block">Description
                  <textarea className={inputClass} name="description" value={draft.description} onChange={changeField} maxLength={5000} rows={5} />
                </label>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">Metal
                    <select className={inputClass} name="metal" value={draft.metal} onChange={changeField}>
                      <option value="" disabled>Select metal</option>
                      <option value="gold">Gold</option>
                      <option value="silver">Silver</option>
                    </select>
                  </label>
                  <label className="block">Purity
                    <select className={inputClass} name="purity" value={draft.purity} onChange={changeField}>
                      <option value="" disabled>Select purity</option>
                      {(puritiesByMetal[draft.metal] || []).map(purity => <option key={purity}>{purity}</option>)}
                    </select>
                  </label>
                </div>
                <label className="block">Color
                  <input className={inputClass} name="color" value={draft.color} onChange={changeField} maxLength={100} />
                </label>
                <label className="block">Available sizes
                  <input className={inputClass} name="sizes" value={draft.sizes} onChange={changeField} placeholder="12, 14, 16" />
                  <span className="text-sm text-stone-600">Separate sizes with commas. Leave blank to use the category defaults.</span>
                </label>
                <label className="block">Diamond type
                  <select className={inputClass} name="diamondType" value={draft.diamondType} onChange={changeField}>
                    <option value="">Use storefront defaults</option>
                    {Object.entries(diamondTypes).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                  </select>
                </label>
                <label className="block">Selling amount (INR)
                  <input className={inputClass} type="number" min="0" step="0.01" name="amountINR" value={draft.amountINR} onChange={changeField} />
                  <span className="text-sm text-stone-600">Leave blank for the calculated price of ?{calcTotalPriceINR({ ...draft, amountINR: null }).toLocaleString("en-IN")}.</span>
                </label>
                {Object.entries(numberFields).map(([name, label]) => (
                  <label key={name} className="block">{label}
                    <input className={inputClass} type="number" min="0" step="any" name={name} value={draft[name]} onChange={changeField} />
                  </label>
                ))}
                <label className="block">Availability
                  <select className={inputClass} name="status" value={draft.status} onChange={changeField}>
                    <option value="" disabled>Select availability</option>
                    <option value="live">Live</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </label>
                <button className={primaryClass}>{saving ? "Saving…" : "Save changes"}</button>
              </fieldset>
            </form>
          )}
        </div>
      )}
    </main>
  );
}
