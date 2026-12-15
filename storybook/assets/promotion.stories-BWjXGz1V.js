import{j as e}from"./iframe-BJCqelJP.js";import{B as c}from"./button-CngJ0eIi.js";import{H as j}from"./heading-DAj8qREB.js";import{c as y}from"./utils-Bk382tBs.js";import{f as N,a as d}from"./figma-design-gKpLZAP4.js";import"./preload-helper-PPVm8Dsz.js";import"./index-N0acosZN.js";import"./Button-M5LAZHLR.js";import"./useButton-C-SipVnp.js";import"./floating-ui.utils.dom-fdL_FqU1.js";import"./useRenderElement-By3d2Hn_.js";function C({variant:t="event",heading:l,description:i,media:u,actions:m,note:p,headingLevel:f=3,children:h,className:B,...x}){return e.jsxs("section",{...x,"data-variant":t,className:y("flex w-full flex-col items-stretch gap-2 rounded-md bg-secondary p-5 text-secondary-foreground",t==="event"&&"min-h-[5.75rem]",t==="support"&&"min-h-40 gap-3",B),children:[t==="product"&&u,l&&e.jsx(j,{level:f,className:"text-lg leading-[1.3] font-bold",children:l}),i&&e.jsx("div",{className:"text-sm leading-normal text-muted-foreground",children:i}),t!=="product"&&u,h,m&&e.jsx("div",{className:"flex gap-2 [&>*]:flex-1",children:m}),p&&e.jsx("p",{className:"text-xs text-muted-foreground",children:p})]})}function g({labels:t}){return e.jsx("ol",{"aria-label":"룰렛 항목",className:"relative aspect-square w-full max-w-[18.75rem] rounded-full bg-contain bg-center bg-no-repeat",style:{backgroundImage:`url(${new URL("data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='300'%20height='300'%20viewBox='0%200%20300%20300'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Frame'%3e%3cpath%20id='Vector'%20d='M150%20150V6C175.277%206%20200.109%2012.6537%20222%2025.2923C243.891%2037.931%20262.069%2056.1092%20274.708%2078L150%20150Z'%20fill='%23ECEFF8'/%3e%3cpath%20id='Vector_2'%20d='M150%20150L274.708%2078C287.346%2099.8908%20294%20124.723%20294%20150C294%20175.277%20287.346%20200.109%20274.708%20222L150%20150Z'%20fill='%23D9DEF2'/%3e%3cpath%20id='Vector_3'%20d='M150%20150L274.708%20222C262.069%20243.891%20243.891%20262.069%20222%20274.708C200.109%20287.346%20175.277%20294%20150%20294V150Z'%20fill='%23B4BEE4'/%3e%3cpath%20id='Vector_4'%20d='M150%20150V294C124.723%20294%2099.8908%20287.346%2078%20274.708C56.1092%20262.069%2037.931%20243.891%2025.2923%20222L150%20150Z'%20fill='%23ECEFF8'/%3e%3cpath%20id='Vector_5'%20d='M150%20150L25.2923%20222C12.6537%20200.109%206%20175.277%206%20150C6%20124.723%2012.6537%2099.8908%2025.2923%2078L150%20150Z'%20fill='%23D9DEF2'/%3e%3cpath%20id='Vector_6'%20d='M150%20150L25.2923%2078C37.931%2056.1092%2056.1092%2037.931%2078%2025.2923C99.8908%2012.6537%20124.723%206%20150%206V150Z'%20fill='%23B4BEE4'/%3e%3c/g%3e%3c/svg%3e",import.meta.url).href})`},children:t.map((l,i)=>{const u=(i*60+30)*Math.PI/180;return e.jsx("li",{className:"absolute w-[24%] -translate-x-1/2 -translate-y-1/2 text-center text-sm font-medium",style:{left:50+32*Math.sin(u)+"%",top:50-32*Math.cos(u)+"%"},children:l},i)})})}C.__docgenInfo={description:"",methods:[],displayName:"Promotion",props:{variant:{required:!1,tsType:{name:"union",raw:'"event" | "product" | "support" | "benefit"',elements:[{name:"literal",value:'"event"'},{name:"literal",value:'"product"'},{name:"literal",value:'"support"'},{name:"literal",value:'"benefit"'}]},description:"",defaultValue:{value:'"event"',computed:!1}},heading:{required:!1,tsType:{name:"ReactNode"},description:""},description:{required:!1,tsType:{name:"ReactNode"},description:""},media:{required:!1,tsType:{name:"ReactNode"},description:""},actions:{required:!1,tsType:{name:"ReactNode"},description:""},note:{required:!1,tsType:{name:"ReactNode"},description:""},headingLevel:{required:!1,tsType:{name:"union",raw:"1 | 2 | 3 | 4 | 5 | 6",elements:[{name:"literal",value:"1"},{name:"literal",value:"2"},{name:"literal",value:"3"},{name:"literal",value:"4"},{name:"literal",value:"5"},{name:"literal",value:"6"}]},description:"",defaultValue:{value:"3",computed:!1}}}};g.__docgenInfo={description:"",methods:[],displayName:"PromotionWheel",props:{labels:{required:!0,tsType:{name:"unknown"},description:""}}};const _={title:"Components/P–R/Promotion",component:C,tags:["autodocs"],parameters:{design:N("5843-5814","Promotion · 컴포넌트 가이드"),contentWidth:335},args:{heading:"하나카드 온라인 공항 플랫폼 프로모션",description:"2026.08.03 ~ 2026.12.31"}},s={decorators:[t=>e.jsxs("section",{className:"grid justify-items-start gap-3",children:[e.jsx("h3",{className:"font-bold",children:"이벤트 안내"}),e.jsx(t,{})]})]},a={decorators:[t=>e.jsxs("section",{className:"grid justify-items-start gap-3",children:[e.jsx("h3",{className:"font-bold",children:"상품 안내"}),e.jsx(t,{})]})],args:{variant:"product",heading:"전세계 라운지 이용권",description:"전세계 1,300여개 제휴 공항라운지를 확인해보세요!",media:e.jsx("div",{className:"h-[11.25rem] rounded-md bg-secondary"}),children:e.jsxs(e.Fragment,{children:[e.jsx("del",{className:"text-sm text-muted-foreground",children:"68,000원"}),e.jsxs("p",{className:"flex justify-between font-bold",children:[e.jsx("span",{className:"text-primary",children:"38%"}),"42,000원"]})]}),actions:e.jsx(c,{children:"구매하기"}),note:"{상품 고지정보}"}},r={decorators:[t=>e.jsxs("section",{className:"grid justify-items-start gap-3",children:[e.jsx("h3",{className:"font-bold",children:"제공 혜택"}),e.jsx(t,{})]})],args:{variant:"benefit",heading:"{메인 문구}",description:"{서브 문구}",media:e.jsx("div",{className:"h-[11.25rem] rounded-md bg-secondary"}),actions:e.jsx(c,{size:"lg",children:"무료 1GB 받기"}),note:"*데이터는 1GB 단위로 구매/충전 가능"}},n={decorators:[t=>e.jsxs("section",{className:"grid justify-items-start gap-3",children:[e.jsx("h3",{className:"font-bold",children:"고객지원 안내"}),e.jsx(t,{})]})],args:{variant:"support",heading:"더라운지 고객센터",description:e.jsxs(e.Fragment,{children:["운영 시간 9:00 ~ 17:30",e.jsx("br",{}),"(점심시간 12:00~13:00, 주말/공휴일 휴무)"]}),actions:e.jsxs(e.Fragment,{children:[e.jsx(c,{variant:"outline",size:"sm",children:"1:1 문의"}),e.jsx(c,{variant:"outline",size:"sm",children:"카카오 문의"})]})}},o={decorators:[t=>e.jsxs("section",{className:"grid justify-items-start gap-3",children:[e.jsx("h3",{className:"font-bold",children:"룰렛 이벤트"}),e.jsx(t,{})]})],render:()=>e.jsx(g,{labels:["1칸 명","2칸 명","꽝","4칸 명","5칸 명","6칸 명"]})};s.parameters={...s.parameters,design:d(["5843-5835","이벤트 안내"])};a.parameters={...a.parameters,design:d(["5843-5843","상품 안내"])};r.parameters={...r.parameters,design:d(["5843-5882","제공 혜택"])};n.parameters={...n.parameters,design:d(["5843-5862","고객지원 안내"])};o.parameters={...o.parameters,design:d(["5843-5896","룰렛 이벤트"])};const L=["Default","Product","Benefit","Support","Roulette"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <section className="grid justify-items-start gap-3"><h3 className="font-bold">이벤트 안내</h3><Story /></section>]
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <section className="grid justify-items-start gap-3"><h3 className="font-bold">상품 안내</h3><Story /></section>],
  args: {
    variant: "product",
    heading: "전세계 라운지 이용권",
    description: "전세계 1,300여개 제휴 공항라운지를 확인해보세요!",
    media: <div className="h-[11.25rem] rounded-md bg-secondary" />,
    children: <>
        <del className="text-sm text-muted-foreground">68,000원</del>
        <p className="flex justify-between font-bold">
          <span className="text-primary">38%</span>42,000원
        </p>
      </>,
    actions: <Button>구매하기</Button>,
    note: "{상품 고지정보}"
  }
}`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <section className="grid justify-items-start gap-3"><h3 className="font-bold">제공 혜택</h3><Story /></section>],
  args: {
    variant: "benefit",
    heading: "{메인 문구}",
    description: "{서브 문구}",
    media: <div className="h-[11.25rem] rounded-md bg-secondary" />,
    actions: <Button size="lg">무료 1GB 받기</Button>,
    note: "*데이터는 1GB 단위로 구매/충전 가능"
  }
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <section className="grid justify-items-start gap-3"><h3 className="font-bold">고객지원 안내</h3><Story /></section>],
  args: {
    variant: "support",
    heading: "더라운지 고객센터",
    description: <>
        운영 시간 9:00 ~ 17:30
        <br />
        (점심시간 12:00~13:00, 주말/공휴일 휴무)
      </>,
    actions: <>
        <Button variant="outline" size="sm">
          1:1 문의
        </Button>
        <Button variant="outline" size="sm">
          카카오 문의
        </Button>
      </>
  }
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <section className="grid justify-items-start gap-3"><h3 className="font-bold">룰렛 이벤트</h3><Story /></section>],
  render: () => <PromotionWheel labels={["1칸 명", "2칸 명", "꽝", "4칸 명", "5칸 명", "6칸 명"]} />
}`,...o.parameters?.docs?.source}}};export{r as Benefit,s as Default,a as Product,o as Roulette,n as Support,L as __namedExportsOrder,_ as default};
