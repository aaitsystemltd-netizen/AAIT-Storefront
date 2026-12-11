import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const catalog=JSON.parse(readFileSync(new URL("../data/products.json",import.meta.url),"utf8"));
test("catalog contains all 241 published products from initial snapshot",()=>{assert.equal(catalog.products.length,241);assert.equal(catalog.currency,"HKD");});
test("catalog contains only explicitly public fields and valid prices",()=>{const allowed=["category","maxPrice","name","originalPrice","price"];for(const p of catalog.products){assert.deepEqual(Object.keys(p).sort(),allowed);assert.ok(p.name.trim());assert.ok(["gpu","ram","ssd","cooling","psu","charger","other"].includes(p.category));for(const key of ["price","maxPrice","originalPrice"])assert.ok(p[key]===null||Number.isFinite(p[key])&&p[key]>0);assert.ok(p.maxPrice===null||p.price!==null&&p.maxPrice>=p.price);}});
test("category counts match the export",()=>{const counts={};for(const p of catalog.products)counts[p.category]=(counts[p.category]||0)+1;assert.deepEqual(counts,{gpu:4,ram:11,ssd:5,cooling:2,charger:7,other:6,psu:206});});
