import{j as e}from"./iframe-BJe2UAbY.js";import{L as x}from"./icon-BgzEs8ps.js";import{S as A}from"./spinner-D-mHtrm4.js";import{B as z}from"./button-group-CMfSbjEf.js";import{B as r}from"./button-BTmM6DoZ.js";import{a as E,f as a}from"./figma-design-r11OZ9PX.js";import{A as N}from"./arrow-up-right-Br3armnb.js";import{G as F}from"./git-branch-CsnJVbJR.js";import"./preload-helper-PPVm8Dsz.js";import"./createLucideIcon-CHcugZU6.js";import"./trash-Mg0i_OTz.js";import"./plus-BrIU1qCC.js";import"./heart-pwn9Aadt.js";import"./utils-Bk382tBs.js";import"./index-N0acosZN.js";import"./Button-BVeP3l1b.js";import"./useButton-B70ybO0l.js";import"./floating-ui.utils.dom-CcCKGxdF.js";import"./useRenderElement-Dqk3gsYn.js";const L=[["default","기본"],["secondary","보조"],["outline","테두리"],["ghost","배경 없음"],["destructive","삭제"],["link","링크"]],G=["xs","sm","default","lg"],b=["icon-xs","icon-sm","icon","icon-lg"],S={xs:"가장 작게",sm:"작은 크기",default:"기본",lg:"큰 크기","icon-xs":"아주 작은","icon-sm":"작은",icon:"기본","icon-lg":"큰"},Y={id:"components-button",title:"Components/B/Button",component:r,tags:["autodocs"],args:{children:"확인"},parameters:{design:E("5836-12617","Button · 컴포넌트 가이드")}},n={decorators:[s=>e.jsxs("section",{className:"grid justify-items-start gap-3",children:[e.jsx("h3",{className:"font-bold",children:"Dialog 하단 버튼"}),e.jsx(s,{}),e.jsx("p",{className:"text-sm text-muted-foreground",children:"취소(Secondary)를 왼쪽에, 확인(Primary)을 오른쪽에 둡니다."})]})],render:()=>e.jsxs("div",{className:"flex gap-2",children:[e.jsx(r,{variant:"secondary",children:"취소"}),e.jsx(r,{children:"확인"})]})},t={parameters:{docs:{description:{story:'Figma의 Variant=Secondary(브랜드 색 테두리)입니다. 코드에서는 variant="secondary"를 씁니다.'}}},args:{variant:"secondary",children:"테두리형"}},h={name:"소형 동작 버튼",args:{size:"compact",children:"켜기"}},y={args:{disabled:!0,children:"처리 중"}},f={render:()=>e.jsx("div",{className:"flex flex-wrap gap-3",children:L.map(([s,j])=>e.jsx(r,{variant:s,children:j},s))})},o={render:()=>e.jsx("div",{className:"flex flex-wrap items-center gap-3",children:G.map((s,j)=>e.jsxs("div",{className:"flex items-center gap-1",children:[e.jsx(r,{variant:"secondary",size:s,children:S[s]}),e.jsx(r,{variant:"secondary",size:b[j],"aria-label":S[s]+" 바로가기",children:e.jsx(N,{})})]},s))})},D={render:()=>e.jsx("div",{className:"flex items-center gap-3",children:b.map(s=>e.jsx(r,{size:s,"aria-label":`${S[s]} 추가 버튼`,children:e.jsx(x,{name:"plus","aria-hidden":"true"})},s))})},i={parameters:{docs:{description:{story:'Figma의 Variant=Primary입니다. 코드에서는 variant="default"를 씁니다.'}}},args:{children:"버튼"}},c={parameters:{docs:{description:{story:'Figma의 Variant=Third(회색 테두리)입니다. 코드에서는 variant="outline"을 씁니다.'}}},args:{variant:"outline",children:"보조"}},u={args:{variant:"ghost",children:"고스트 버튼"}},d={args:{variant:"destructive",children:"위험 동작"}},m={args:{variant:"link",children:"링크"}},p={render:()=>e.jsxs(r,{variant:"secondary",children:[e.jsx(F,{}),"새 브랜치"]})},l={render:()=>e.jsx(r,{size:"icon",variant:"secondary","aria-label":"위로",children:e.jsx(x,{name:"arrow-up"})})},C={render:()=>e.jsxs("div",{className:"flex gap-2",children:[e.jsx(r,{variant:"secondary",disabled:!0,children:"생성 중"}),e.jsxs(r,{variant:"outline",disabled:!0,children:["다운로드 중",e.jsx(A,{size:"sm"})]})]})},B={render:()=>e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(r,{size:"icon",variant:"secondary","aria-label":"이전",children:e.jsx(x,{name:"arrow-left"})}),e.jsxs(z,{children:[e.jsx(r,{variant:"secondary",children:"보관"}),e.jsx(r,{variant:"secondary",children:"신고"})]}),e.jsxs(z,{children:[e.jsx(r,{variant:"secondary",children:"나중에 알림"}),e.jsx(r,{size:"icon",variant:"secondary","aria-label":"더보기",children:e.jsx(x,{name:"ellipsis"})})]})]})},g={render:()=>e.jsx(r,{render:e.jsx("a",{href:"#login"}),nativeButton:!1,children:"로그인"})},v={render:()=>e.jsx(r,{size:"icon",variant:"secondary","aria-label":"추가",children:e.jsx(x,{name:"circle-fading-plus"})})};n.parameters={...n.parameters,design:a(["5836-12812","Dialog 하단 버튼"])};t.parameters={...t.parameters,design:a(["5851-5143","테두리형"])};o.parameters={...o.parameters,design:a(["5851-5119","크기"])};v.parameters={...v.parameters,design:a(["5851-5188","아이콘"])};i.parameters={...i.parameters,design:a(["5851-5134","기본"])};c.parameters={...c.parameters,design:a(["5851-5152","보조"])};u.parameters={...u.parameters,design:a(["5851-5161","고스트 버튼"])};d.parameters={...d.parameters,design:a(["5851-5170","위험 동작"])};m.parameters={...m.parameters,design:a(["5851-5179","링크"])};p.parameters={...p.parameters,design:a(["5851-5194","아이콘 포함"])};l.parameters={...l.parameters,design:a(["5851-5209","둥근 모서리"])};C.parameters={...C.parameters,design:a(["5851-5215","스피너"])};B.parameters={...B.parameters,design:a(["5851-5221","버튼 그룹"])};g.parameters={...g.parameters,design:a(["5851-5232","자식 요소에 스타일 적용"])};const Z=["Default","Outline","Compact","Disabled","Variants","Sizes","IconSizes","Primary","Secondary","Ghost","Destructive","Link","WithIcon","Rounded","WithSpinner","Group","AsChild","Icon"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <section className="grid justify-items-start gap-3"><h3 className="font-bold">Dialog 하단 버튼</h3><Story /><p className="text-sm text-muted-foreground">취소(Secondary)를 왼쪽에, 확인(Primary)을 오른쪽에 둡니다.</p></section>],
  render: () => <div className="flex gap-2"><Button variant="secondary">취소</Button><Button>확인</Button></div>
}`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Figma의 Variant=Secondary(브랜드 색 테두리)입니다. 코드에서는 variant=\\"secondary\\"를 씁니다."
      }
    }
  },
  args: {
    variant: "secondary",
    children: "테두리형"
  }
}`,...t.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "소형 동작 버튼",
  args: {
    size: "compact",
    children: "켜기"
  }
}`,...h.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    children: "처리 중"
  }
}`,...y.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-wrap gap-3">{variants.map(([variant, label]) => <Button key={variant} variant={variant}>{label}</Button>)}</div>
}`,...f.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-wrap items-center gap-3">{sizes.map((size, index) => <div key={size} className="flex items-center gap-1"><Button variant="secondary" size={size}>{sizeLabels[size]}</Button><Button variant="secondary" size={iconSizes[index]} aria-label={sizeLabels[size] + " 바로가기"}><ArrowUpRight /></Button></div>)}</div>
}`,...o.parameters?.docs?.source}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:'{\n  render: () => <div className="flex items-center gap-3">{iconSizes.map(size => <Button key={size} size={size} aria-label={`${sizeLabels[size]} 추가 버튼`}><LoungeIcon name="plus" aria-hidden="true" /></Button>)}</div>\n}',...D.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Figma의 Variant=Primary입니다. 코드에서는 variant=\\"default\\"를 씁니다."
      }
    }
  },
  args: {
    children: "버튼"
  }
}`,...i.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Figma의 Variant=Third(회색 테두리)입니다. 코드에서는 variant=\\"outline\\"을 씁니다."
      }
    }
  },
  args: {
    variant: "outline",
    children: "보조"
  }
}`,...c.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "ghost",
    children: "고스트 버튼"
  }
}`,...u.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "destructive",
    children: "위험 동작"
  }
}`,...d.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "link",
    children: "링크"
  }
}`,...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <Button variant="secondary"><GitBranch />새 브랜치</Button>
}`,...p.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <Button size="icon" variant="secondary" aria-label="위로"><LoungeIcon name="arrow-up" /></Button>
}`,...l.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex gap-2"><Button variant="secondary" disabled>생성 중</Button><Button variant="outline" disabled>다운로드 중<Spinner size="sm" /></Button></div>
}`,...C.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex items-center gap-2">
    <Button size="icon" variant="secondary" aria-label="이전"><LoungeIcon name="arrow-left" /></Button>
    <ButtonGroup><Button variant="secondary">보관</Button><Button variant="secondary">신고</Button></ButtonGroup>
    <ButtonGroup><Button variant="secondary">나중에 알림</Button><Button size="icon" variant="secondary" aria-label="더보기"><LoungeIcon name="ellipsis" /></Button></ButtonGroup>
  </div>
}`,...B.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <Button render={<a href="#login" />} nativeButton={false}>로그인</Button>
}`,...g.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => <Button size="icon" variant="secondary" aria-label="추가"><LoungeIcon name="circle-fading-plus" /></Button>
}`,...v.parameters?.docs?.source}}};export{g as AsChild,h as Compact,n as Default,d as Destructive,y as Disabled,u as Ghost,B as Group,v as Icon,D as IconSizes,m as Link,t as Outline,i as Primary,l as Rounded,c as Secondary,o as Sizes,f as Variants,p as WithIcon,C as WithSpinner,Z as __namedExportsOrder,Y as default};
