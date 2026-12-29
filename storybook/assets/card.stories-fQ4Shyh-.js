import{j as a}from"./iframe-mvuPDFBi.js";import{n as l}from"./image-CMwlupF8.js";import{a as s}from"./home-media-Ci6FSJgj.js";import{F as p}from"./favorite-button-hWAtCp_7.js";import{C as d,a as u,b as C,c as m,d as x}from"./card--r6zrRVr.js";import{B as o}from"./button-D65gMDHJ.js";import{a as h,f as g}from"./figma-design-r11OZ9PX.js";import{T as B}from"./thumbnail-card-CCc4sjGT.js";import"./preload-helper-PPVm8Dsz.js";import"./utils-Bk382tBs.js";import"./heart-DlPQaZEs.js";import"./createLucideIcon-DYf8vGWY.js";import"./index-N0acosZN.js";import"./Button-l3ZTOwYb.js";import"./useButton-Cqh5Oigy.js";import"./floating-ui.utils.dom-CsWCMhL8.js";import"./useRenderElement-TZDNAfox.js";import"./heading-B6jf9Z7_.js";const n=(r,c)=>a.jsxs(a.Fragment,{children:[r,a.jsx("span",{className:"font-normal",children:c})]}),f=[{name:"전세계 라운지 이용권",price:n("35,000","부터"),photo:s.worldLounge},{name:"마티나 골드 이용권",price:n("45,000","원"),original:"77,000원",discount:"42%",photo:s.matina},{name:"공항 직통열차 예매권",price:n("12,000","원"),original:"13,000원",discount:"8%",photo:s.expressTrain},{name:"더라운지 eSIM",price:n("4,600","부터"),badge:"최대 37% 할인",photo:s.esim},{name:"국내라운지 이용권",original:"89,000원",discount:"42%",price:n("35,000","원"),photo:s.lounge}];function j({item:r}){return a.jsx(B,{title:r.name,price:r.price,badge:"badge"in r?r.badge:void 0,discount:r.discount,originalPrice:r.original,image:a.jsx(l,{unoptimized:!0,width:162,height:162,alt:"",src:r.photo}),favorite:a.jsx(p,{label:r.name}),actions:"badge"in r?a.jsx(o,{size:"xs",children:"구매 / 충전 하기"}):a.jsxs(a.Fragment,{children:[a.jsx(o,{size:"xs",variant:"secondary",children:"사용처"}),a.jsx(o,{size:"xs",children:"구매하기"})]})})}const M={id:"components-card",title:"Components/C/Card",component:d,tags:["autodocs"],parameters:{design:h("5843-1720","Card · 컴포넌트 가이드")}},e={decorators:[r=>a.jsxs("section",{className:"grid justify-items-start gap-3",children:[a.jsx("h3",{className:"font-bold",children:"썸네일 카드 유형"}),a.jsx("p",{className:"text-sm text-muted-foreground",children:"Thumbnail Card"}),a.jsx("p",{className:"text-sm text-muted-foreground",children:"A product card with a thumbnail, pricing and purchase actions."}),a.jsx(r,{})]})],render:()=>a.jsx("div",{className:"flex flex-wrap gap-6",children:f.map(r=>a.jsx("div",{className:"w-[10.09375rem] max-w-full",children:a.jsx(j,{item:r})},r.name))})},i={render:()=>a.jsxs(d,{className:"max-w-sm",children:[a.jsxs(u,{children:[a.jsx(C,{children:"안내 카드"}),a.jsx(m,{children:"라운지 이용 안내"})]}),a.jsx(x,{children:"입장할 때 이용권을 제시해 주세요."})]})},t={name:"가로형",parameters:{docs:{description:{story:"Figma Card Layout=Horizontal입니다. 콘텐츠를 한 줄로 배치합니다."}}},render:()=>a.jsxs("div",{className:"grid max-w-md gap-3",children:[a.jsxs(d,{orientation:"horizontal",children:[a.jsxs(u,{className:"flex-1 px-0",children:[a.jsx(C,{children:"전세계 라운지 이용권"}),a.jsx(m,{children:"1,300여 개 공항 라운지에서 사용할 수 있습니다."})]}),a.jsx(o,{size:"sm",variant:"secondary",children:"사용처"})]}),a.jsx(d,{orientation:"horizontal",size:"sm",children:a.jsxs(u,{className:"flex-1 px-0",children:[a.jsx(C,{children:"작은 가로형 카드"}),a.jsx(m,{children:"촘촘한 목록에 씁니다."})]})})]})};e.parameters={...e.parameters,design:g(["5843-1742","썸네일 카드 유형"])};const O=["Default","Basic","Horizontal"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <section className="grid justify-items-start gap-3"><h3 className="font-bold">썸네일 카드 유형</h3><p className="text-sm text-muted-foreground">Thumbnail Card</p><p className="text-sm text-muted-foreground">A product card with a thumbnail, pricing and purchase actions.</p><Story /></section>],
  render: () => <div className="flex flex-wrap gap-6">
      {samples.map(item => <div key={item.name} className="w-[10.09375rem] max-w-full">
          <Sample item={item} />
        </div>)}
    </div>
}`,...e.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <Card className="max-w-sm">
      <CardHeader>
        <CardTitle>안내 카드</CardTitle>
        <CardDescription>라운지 이용 안내</CardDescription>
      </CardHeader>
      <CardContent>입장할 때 이용권을 제시해 주세요.</CardContent>
    </Card>
}`,...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
}`,...t.parameters?.docs?.source}}};export{i as Basic,e as Default,t as Horizontal,O as __namedExportsOrder,M as default};
