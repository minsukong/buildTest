import{j as e,r as b}from"./iframe-CVWDboLH.js";import{T as r}from"./tabs-BFX4DsWF.js";import{f as B,a as n}from"./figma-design-gKpLZAP4.js";import{c as D}from"./createLucideIcon-DXbRIFlB.js";import{C as g}from"./code-BGdLtQyN.js";import"./preload-helper-PPVm8Dsz.js";import"./utils-Bk382tBs.js";import"./TabsList-W62-mxaA.js";import"./useControlled-DN7RecTB.js";import"./floating-ui.utils.dom-762ZwEkn.js";import"./useRenderElement-DN1Lgk4c.js";import"./useCompositeListItem-DfGYn1xZ.js";import"./reason-parts-BtB2jLYj.js";import"./owner-CvMgaIeV.js";import"./useBaseUiId-D-ksC4kW.js";import"./CompositeRoot-lSlTZAHR.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-oBHJTV9c.js";import"./composite-Bj8NU7JI.js";import"./event-DtnnZ48M.js";import"./shared-BwuzQDa5.js";import"./env-BqL7ZbKB.js";import"./constants-M0vQPnEJ.js";import"./shadowDom-DE_fVTKo.js";import"./useButton-CHo1ZSaz.js";import"./DirectionContext-C0kvvWbE.js";import"./useCompositeItem-LdIf4CxP.js";import"./inertValue-BqSLtdft.js";import"./useOpenChangeComplete-BjIhPNAp.js";import"./useAnimationFrame-DrGazLtJ.js";import"./useOnMount-Cr4yum2h.js";import"./index-BB_vpaf8.js";import"./getFiniteAnimations-9ZGB5sL_.js";import"./PrehydrationScript-B0rw0U4g.js";import"./CSPContext-BWlwV9z9.js";import"./index-BVGZZSiU.js";import"./getCssDimensions-zc1d-z73.js";import"./getElementTransform-C9U2dr4p.js";const C={name:"app-window",size:24,node:[["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}],["path",{d:"M10 4v4",key:"pp8u80"}],["path",{d:"M2 8h20",key:"d11cs7"}],["path",{d:"M6 4v4",key:"1svtjw"}]]};C.node;const x=D(C),c=[{label:"Overview"},{label:"Analytics"},{label:"Reports"}],se={title:"Components/T/Tabs",tags:["autodocs"],parameters:{design:B("5836-13086","Tabs · 컴포넌트 가이드"),docs:{description:{component:"실제 선택 위치를 따라가는 표시선과 연결된 탭 패널을 제공합니다."}}}},a={decorators:[m=>e.jsxs("section",{className:"grid justify-items-start gap-3",children:[e.jsx("h3",{className:"font-bold",children:"탭과 콘텐츠 영역"}),e.jsx("p",{className:"text-sm text-muted-foreground",children:"탭과 별도의 콘텐츠 단락 사이는 gap-7(28px)을 적용합니다."}),e.jsx(m,{})]})],render:()=>e.jsx(r,{label:"대시보드",items:c})},l={render:()=>e.jsx(r,{label:"대시보드",items:c,variant:"default"})},t={render:()=>e.jsx(r,{label:"계정 설정",items:[{label:"계정"},{label:"비밀번호"},{label:"알림"}],orientation:"vertical"})},i={render:()=>e.jsx(r,{label:"라운지 정보",items:[{label:"상세",content:"제1터미널 4층"},{label:"이용 조건",content:"출발 당일 이용 가능"},{label:"지난 예약",disabled:!0}]})},s={name:"폭 채움 · 제어형",render:function(){const[p,d]=b.useState("domestic");return e.jsx(r,{label:"로그인 유형",fill:!0,value:p,onValueChange:d,items:[{label:"내국인",value:"domestic",content:"내국인 로그인"},{label:"외국인",value:"foreign",content:"외국인 로그인"}]})}},o={render:()=>e.jsx(r,{label:"메뉴",items:[{label:"홈"},{label:"비활성",disabled:!0}]})},u={render:()=>e.jsx(r,{label:"보기",items:[{label:"미리보기",icon:e.jsx(x,{size:16})},{label:"코드",icon:e.jsx(g,{size:16})}]})};a.parameters={...a.parameters,design:n(["5836-13256","탭과 콘텐츠 영역"])};t.parameters={...t.parameters,design:n(["5851-16936","세로 배치"])};o.parameters={...o.parameters,design:n(["5851-16943","비활성"])};u.parameters={...u.parameters,design:n(["5851-16949","아이콘"])};s.parameters={...s.parameters,contentWidth:335,design:n(["5032-212","로그인-내국인 (탭 사용 예)"])};const oe=["Default","Filled","Vertical","WithContent","FillControlled","Disabled","Icons"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <section className="grid justify-items-start gap-3"><h3 className="font-bold">탭과 콘텐츠 영역</h3><p className="text-sm text-muted-foreground">탭과 별도의 콘텐츠 단락 사이는 gap-7(28px)을 적용합니다.</p><Story /></section>],
  render: () => <Tabs label="대시보드" items={items} />
}`,...a.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <Tabs label="대시보드" items={items} variant="default" />
}`,...l.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => <Tabs label="계정 설정" items={[{
    label: "계정"
  }, {
    label: "비밀번호"
  }, {
    label: "알림"
  }]} orientation="vertical" />
}`,...t.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <Tabs label="라운지 정보" items={[{
    label: "상세",
    content: "제1터미널 4층"
  }, {
    label: "이용 조건",
    content: "출발 당일 이용 가능"
  }, {
    label: "지난 예약",
    disabled: true
  }]} />
}`,...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "폭 채움 · 제어형",
  render: function Render() {
    const [value, setValue] = useState("domestic");
    return <Tabs label="로그인 유형" fill value={value} onValueChange={setValue} items={[{
      label: "내국인",
      value: "domestic",
      content: "내국인 로그인"
    }, {
      label: "외국인",
      value: "foreign",
      content: "외국인 로그인"
    }]} />;
  }
}`,...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <Tabs label="메뉴" items={[{
    label: "홈"
  }, {
    label: "비활성",
    disabled: true
  }]} />
}`,...o.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => <Tabs label="보기" items={[{
    label: "미리보기",
    icon: <AppWindow size={16} />
  }, {
    label: "코드",
    icon: <Code size={16} />
  }]} />
}`,...u.parameters?.docs?.source}}};export{a as Default,o as Disabled,s as FillControlled,l as Filled,u as Icons,t as Vertical,i as WithContent,oe as __namedExportsOrder,se as default};
