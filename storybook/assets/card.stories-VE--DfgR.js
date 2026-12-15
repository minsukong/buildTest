import{j as r}from"./iframe-BJCqelJP.js";import{n as c}from"./image-BLEzALVa.js";import{F as l}from"./favorite-button-7w4xzxua.js";import{C as o,a as u,b as d,c as m,d as p}from"./card-CVSZboB9.js";import{B as i}from"./button-CngJ0eIi.js";import{f as x,a as h}from"./figma-design-gKpLZAP4.js";import{T as g}from"./thumbnail-card-URzQNYal.js";import"./preload-helper-PPVm8Dsz.js";import"./utils-Bk382tBs.js";import"./heart-Kwl8QMjs.js";import"./createLucideIcon-C3odZqhd.js";import"./index-N0acosZN.js";import"./Button-M5LAZHLR.js";import"./useButton-C-SipVnp.js";import"./floating-ui.utils.dom-fdL_FqU1.js";import"./useRenderElement-By3d2Hn_.js";import"./heading-DAj8qREB.js";const s=(e,C)=>r.jsxs(r.Fragment,{children:[e,r.jsx("span",{className:"font-normal",children:C})]}),f=[{name:"전세계 라운지 이용권",price:s("35,000","부터"),photo:new URL(""+new URL("world-lounge-KVPvBQEB.jpg",import.meta.url).href,import.meta.url).href},{name:"마티나 골드 이용권",price:s("45,000","원"),original:"77,000원",discount:"42%",photo:new URL(""+new URL("matina-B6vN98uO.jpg",import.meta.url).href,import.meta.url).href},{name:"공항 직통열차 예매권",price:s("12,000","원"),original:"13,000원",discount:"8%",photo:new URL(""+new URL("express-train-B2sSmutz.jpg",import.meta.url).href,import.meta.url).href},{name:"더라운지 eSIM",price:s("4,600","부터"),badge:"최대 37% 할인",photo:new URL(""+new URL("esim-D_vydZoF.jpg",import.meta.url).href,import.meta.url).href},{name:"국내라운지 이용권",original:"89,000원",discount:"42%",price:s("35,000","원"),photo:new URL(""+new URL("lounge-qQhr40rQ.jpg",import.meta.url).href,import.meta.url).href}];function B({item:e}){return r.jsx(g,{title:e.name,price:e.price,badge:"badge"in e?e.badge:void 0,discount:e.discount,originalPrice:e.original,image:r.jsx(c,{unoptimized:!0,width:162,height:162,alt:"",src:e.photo}),favorite:r.jsx(l,{label:e.name}),actions:"badge"in e?r.jsx(i,{size:"xs",children:"구매 / 충전 하기"}):r.jsxs(r.Fragment,{children:[r.jsx(i,{size:"xs",variant:"secondary",children:"사용처"}),r.jsx(i,{size:"xs",children:"구매하기"})]})})}const _={id:"components-card",title:"Components/C/Card",component:o,tags:["autodocs"],parameters:{design:x("5843-1720","Card · 컴포넌트 가이드")}},a={decorators:[e=>r.jsxs("section",{className:"grid justify-items-start gap-3",children:[r.jsx("h3",{className:"font-bold",children:"썸네일 카드 유형"}),r.jsx("p",{className:"text-sm text-muted-foreground",children:"Thumbnail Card"}),r.jsx("p",{className:"text-sm text-muted-foreground",children:"A product card with a thumbnail, pricing and purchase actions."}),r.jsx(e,{})]})],render:()=>r.jsx("div",{className:"flex flex-wrap gap-6",children:f.map(e=>r.jsx("div",{className:"w-[10.09375rem] max-w-full",children:r.jsx(B,{item:e})},e.name))})},n={render:()=>r.jsxs(o,{className:"max-w-sm",children:[r.jsxs(u,{children:[r.jsx(d,{children:"안내 카드"}),r.jsx(m,{children:"라운지 이용 안내"})]}),r.jsx(p,{children:"입장할 때 이용권을 제시해 주세요."})]})},t={name:"가로형",parameters:{docs:{description:{story:"Figma Card Layout=Horizontal입니다. 콘텐츠를 한 줄로 배치합니다."}}},render:()=>r.jsxs("div",{className:"grid max-w-md gap-3",children:[r.jsxs(o,{orientation:"horizontal",children:[r.jsxs(u,{className:"flex-1 px-0",children:[r.jsx(d,{children:"전세계 라운지 이용권"}),r.jsx(m,{children:"1,300여 개 공항 라운지에서 사용할 수 있습니다."})]}),r.jsx(i,{size:"sm",variant:"secondary",children:"사용처"})]}),r.jsx(o,{orientation:"horizontal",size:"sm",children:r.jsxs(u,{className:"flex-1 px-0",children:[r.jsx(d,{children:"작은 가로형 카드"}),r.jsx(m,{children:"촘촘한 목록에 씁니다."})]})})]})};a.parameters={...a.parameters,design:h(["5843-1742","썸네일 카드 유형"])};const Q=["Default","Basic","Horizontal"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <section className="grid justify-items-start gap-3"><h3 className="font-bold">썸네일 카드 유형</h3><p className="text-sm text-muted-foreground">Thumbnail Card</p><p className="text-sm text-muted-foreground">A product card with a thumbnail, pricing and purchase actions.</p><Story /></section>],
  render: () => <div className="flex flex-wrap gap-6">
      {samples.map(item => <div key={item.name} className="w-[10.09375rem] max-w-full">
          <Sample item={item} />
        </div>)}
    </div>
}`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => <Card className="max-w-sm">
      <CardHeader>
        <CardTitle>안내 카드</CardTitle>
        <CardDescription>라운지 이용 안내</CardDescription>
      </CardHeader>
      <CardContent>입장할 때 이용권을 제시해 주세요.</CardContent>
    </Card>
}`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: "가로형",
  parameters: {
    docs: {
      description: {
        story: "Figma Card Layout=Horizontal입니다. 콘텐츠를 한 줄로 배치합니다."
      }
    }
  },
  render: () => <div className="grid max-w-md gap-3">
      <Card orientation="horizontal">
        <CardHeader className="flex-1 px-0">
          <CardTitle>전세계 라운지 이용권</CardTitle>
          <CardDescription>1,300여 개 공항 라운지에서 사용할 수 있습니다.</CardDescription>
        </CardHeader>
        <Button size="sm" variant="secondary">사용처</Button>
      </Card>
      <Card orientation="horizontal" size="sm">
        <CardHeader className="flex-1 px-0">
          <CardTitle>작은 가로형 카드</CardTitle>
          <CardDescription>촘촘한 목록에 씁니다.</CardDescription>
        </CardHeader>
      </Card>
    </div>
}`,...t.parameters?.docs?.source}}};export{n as Basic,a as Default,t as Horizontal,Q as __namedExportsOrder,_ as default};
