import test from "node:test";
import assert from "node:assert/strict";
import { categoryLink } from "../lib/commerce/category-links.mjs";
const origin="https://www.tko101.com.hk";
test("unconfigured category never falls back to homepage",()=>{for(const path of [undefined,""," ","/","/?q=test","/abc/.."]) assert.equal(categoryLink(origin,path),null);});
test("verified category resolves to exact destination",()=>assert.equal(categoryLink(origin,"/categories/corsair-psu"),origin+"/categories/corsair-psu"));
test("reject external and malformed category links",()=>{for(const path of ["//example.com","https://example.com","/\\example.com"]) assert.equal(categoryLink(origin,path),null);});
