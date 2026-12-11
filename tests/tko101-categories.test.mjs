import test from "node:test";
import assert from "node:assert/strict";
import { TKO101_ORIGIN, resolveCategory } from "../lib/commerce/tko101-categories.mjs";
const expected = {
  cpu:"cpu-processor", gpu:"gpu-graphic-card", ssd:"ssd",
  ram:"ram", cooling:"cooler-aio", psu:"power-supply"
};
test("all six merchant-provided links resolve exactly",()=>{
  for(const [category,slug] of Object.entries(expected)){
    for(const override of [undefined,""," "]) assert.equal(resolveCategory(TKO101_ORIGIN,category,override),TKO101_ORIGIN+"/categories/"+slug);
  }
});
test("missing categories remain inquiries",()=>{
  for(const category of ["motherboard","case","constructor"]) assert.equal(resolveCategory(TKO101_ORIGIN,category,undefined),null);
});
test("default paths never leak to a different store origin",()=>{
  assert.equal(resolveCategory("https://other.example","gpu",undefined),null);
});
test("explicit overrides work but external redirects are rejected",()=>{
  assert.equal(resolveCategory(TKO101_ORIGIN,"psu","/categories/corsair-psu"),TKO101_ORIGIN+"/categories/corsair-psu");
  assert.equal(resolveCategory(TKO101_ORIGIN,"gpu","//other.example"),null);
});
