import test from "node:test";
import assert from "node:assert/strict";
import { shoplineUrl } from "../lib/commerce/shopline.mjs";
test("unset origin does not create a fake shop link",()=>assert.equal(shoplineUrl(undefined),null));
test("HTTPS shop and configured categories resolve",()=>{
  assert.equal(shoplineUrl("https://shop.example.com"),"https://shop.example.com/");
  assert.equal(shoplineUrl("https://shop.example.com","/collections/gpu"),"https://shop.example.com/collections/gpu");
});
test("reject invalid origin and cross-origin paths",()=>{
  for(const origin of ["http://shop.example.com","https://u:p@shop.example.com","https://shop.example.com/foo","https://shop.example.com?x=1"]) assert.equal(shoplineUrl(origin),null);
  for(const path of ["//evil.example","/\\evil.example","https://evil.example","/\n/evil.example"]) assert.equal(shoplineUrl("https://shop.example.com",path),null);
});
