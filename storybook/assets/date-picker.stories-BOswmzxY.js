import{r,j as e}from"./iframe-BJe2UAbY.js";import{B as k}from"./button-BTmM6DoZ.js";import{C as N}from"./calendar-Cgjrji0d.js";import{I as y}from"./input-group-B6f7YJTW.js";import{L as E}from"./label-BBR7Iol0.js";import{c as w}from"./utils-Bk382tBs.js";import{D as I}from"./date-picker-DhVTFthp.js";import{f as n,a as K}from"./figma-design-r11OZ9PX.js";import{I as v,C as F}from"./icon-BgzEs8ps.js";import{P as L,a as _,b as U,c as M,d as z}from"./PopoverPopup-NsEB1zXj.js";import"./preload-helper-PPVm8Dsz.js";import"./index-N0acosZN.js";import"./Button-BVeP3l1b.js";import"./useButton-B70ybO0l.js";import"./floating-ui.utils.dom-CcCKGxdF.js";import"./useRenderElement-Dqk3gsYn.js";import"./createLucideIcon-CHcugZU6.js";import"./trash-Mg0i_OTz.js";import"./plus-BrIU1qCC.js";import"./heart-pwn9Aadt.js";import"./FloatingRootStore-BaTfJQ3K.js";import"./useOpenChangeComplete-t7Vp8bPd.js";import"./useAnimationFrame-6LQoVdJ2.js";import"./useOnMount-BVblpVav.js";import"./index-CXgzC3vQ.js";import"./getFiniteAnimations-9ZGB5sL_.js";import"./addEventListener-C7Nm7Zds.js";import"./useBaseUiId-BVoC0Oue.js";import"./visuallyHidden-BsIGJQ4u.js";import"./event-DtnnZ48M.js";import"./shared-BwuzQDa5.js";import"./env-BqL7ZbKB.js";import"./engine-DgEYdLxV.js";import"./owner-CvMgaIeV.js";import"./shadowDom-CvSH5Wbk.js";import"./composite-CeakQb1i.js";import"./constants-M0vQPnEJ.js";import"./reason-parts-DqR64Td2.js";import"./useTimeout-tFPy4Q8d.js";import"./element-BefoxkcD.js";import"./index-DAAK4rx_.js";import"./usePopupHandleStore-CIS0jXkj.js";import"./useTriggerFocusGuards-DkMQWEGy.js";import"./useOpenInteractionType-fQ44HBVi.js";import"./useValueAsRef-dqXcyBUj.js";import"./useValueChanged-C9aSaQav.js";import"./safePolygon-CSXn2a0s.js";import"./useClick-B4JG4wBg.js";import"./inertValue-z4fPXtA8.js";import"./usePositioner-YfIahhWI.js";import"./DirectionContext-Ta5X5Wnk.js";import"./useAnchoredPopupScrollLock-DYhGIRqU.js";import"./composite-kob5Md3I.js";import"./ToolbarRootContext-D5K3Y5NK.js";const{fn:A}=__STORYBOOK_MODULE_TEST__,Ge={title:"Components/D–F/Date Picker",component:I,tags:["autodocs"],args:{label:"날짜",placeholder:"날짜 선택",defaultMonth:"2026-02-10",locale:"ko-KR"},parameters:{design:K("5843-2902","Date Picker · 컴포넌트 가이드")}},D={},p={tags:["open-state"],args:{defaultOpen:!0,locale:"en-US",label:"Date",placeholder:"Pick a date"}},m={tags:["open-state"],args:{mode:"range",label:"날짜 범위 선택",placeholder:"기간 선택",locale:"ko-KR",defaultRange:{from:"2026-01-20",to:"2026-02-09"},name:"from",endName:"to",defaultOpen:!0,onRangeChange:A()}},i={tags:["open-state"],args:{mode:"date-time",label:"날짜",placeholder:"날짜 선택",defaultTime:"10:30:00",locale:"ko-KR",timeName:"time",defaultOpen:!0,onTimeChange:A()}},u={tags:["open-state"],args:{captionLayout:"dropdown",label:"날짜",placeholder:"날짜 선택",defaultMonth:"2026-05-01",locale:"ko-KR",min:"1900-01-01",defaultOpen:!0}},x=c=>new Intl.DateTimeFormat("ko-KR",{year:"numeric",month:"long",day:"numeric",timeZone:"UTC"}).format(new Date(c+"T00:00:00Z"));function O({label:c,text:g,onText:o,icon:s,iconLabel:t,date:a,onDate:C,hint:h,className:P,dropdown:j}){const B=r.useId(),S=r.useId(),[R,T]=r.useState(!0);return e.jsxs("div",{className:w("grid gap-2",P),children:[e.jsx(E,{htmlFor:B,children:c}),e.jsxs(y,{children:[e.jsx("input",{id:B,value:g,"aria-describedby":h?S:void 0,onChange:b=>o(b.currentTarget.value)}),e.jsxs(L,{open:R,onOpenChange:T,children:[e.jsx(_,{render:e.jsx(k,{type:"button",variant:"ghost",size:"icon-xs","aria-label":t,className:"text-muted-foreground data-popup-open:bg-transparent"}),children:s}),e.jsx(U,{children:e.jsx(M,{align:"end",sideOffset:8,alignOffset:-10,className:"z-50",children:e.jsx(z,{className:"tlds-popup block! min-w-0! border-0! bg-transparent! p-0! shadow-none!",children:e.jsx(N,{today:"2026-02-23",value:a,defaultMonth:a.slice(0,8)+"01",minimumWeeks:5,captionLayout:j?"dropdown":"label",onChange:b=>{C(b),T(!1)}})})})})]})]}),h&&e.jsx("p",{id:S,className:"text-sm text-muted-foreground",children:h})]})}const d={tags:["open-state"],render:function(){const[g,o]=r.useState("2026-02-01"),[s,t]=r.useState(x("2026-02-01"));return e.jsx(O,{className:"w-52",label:"구독 날짜",text:s,onText:t,date:g,onDate:a=>{o(a),t(x(a))},icon:e.jsx(v,{"aria-hidden":!0}),iconLabel:"달력 열기"})}},l={tags:["open-state"],render:function(){const[g,o]=r.useState("2일 후"),[s,t]=r.useState("2026-05-15");return e.jsx(O,{dropdown:!0,className:"max-w-xs",label:"일정 날짜",text:g,date:s,onText:a=>{o(a);const C=/^(\d{1,3})일 후$/.exec(a);C&&t(new Date(Date.UTC(2026,4,13+Number(C[1]))).toISOString().slice(0,10))},onDate:a=>{t(a),o(x(a))},icon:e.jsx(F,{"aria-hidden":!0}),iconLabel:"달력에서 선택",hint:e.jsxs(e.Fragment,{children:["게시물이 ",x(s),"에 공개됩니다."]})})}},f={name:"입력칸 모양",args:{appearance:"field",defaultValue:"2026-12-16","aria-label":"시작일"},parameters:{design:n(["8475-563","입력칸 모양"])}};p.parameters={...p.parameters,design:n(["5843-2926","Group"])};m.parameters={...m.parameters,design:n(["5851-9618","범위 선택"])};i.parameters={...i.parameters,design:n(["5851-9833","시간 선택"])};u.parameters={...u.parameters,design:n(["5851-9723","생년월일"])};d.parameters={...d.parameters,design:n(["5851-9774","입력창"])};l.parameters={...l.parameters,design:n(["5851-9904","자연어 날짜 입력"])};const Ve=["Default","Opened","Range","DateAndTime","Birthday","InputDate","NaturalLanguagePicker","FieldAppearance"];D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:"{}",...D.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  tags: ["open-state"],
  args: {
    defaultOpen: true,
    locale: "en-US",
    label: "Date",
    placeholder: "Pick a date"
  }
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  tags: ["open-state"],
  args: {
    mode: "range",
    label: "날짜 범위 선택",
    placeholder: "기간 선택",
    locale: "ko-KR",
    defaultRange: {
      from: "2026-01-20",
      to: "2026-02-09"
    },
    name: "from",
    endName: "to",
    defaultOpen: true,
    onRangeChange: fn()
  }
}`,...m.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  tags: ["open-state"],
  args: {
    mode: "date-time",
    label: "날짜",
    placeholder: "날짜 선택",
    defaultTime: "10:30:00",
    locale: "ko-KR",
    timeName: "time",
    defaultOpen: true,
    onTimeChange: fn()
  }
}`,...i.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  tags: ["open-state"],
  args: {
    captionLayout: "dropdown",
    label: "날짜",
    placeholder: "날짜 선택",
    defaultMonth: "2026-05-01",
    locale: "ko-KR",
    min: "1900-01-01",
    defaultOpen: true
  }
}`,...u.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  tags: ["open-state"],
  render: function InputDateExample() {
    const [date, setDate] = useState("2026-02-01");
    const [text, setText] = useState(formatKo("2026-02-01"));
    return <CalendarField className="w-52" label="구독 날짜" text={text} onText={setText} date={date} onDate={next => {
      setDate(next);
      setText(formatKo(next));
    }} icon={<Info aria-hidden />} iconLabel="달력 열기" />;
  }
}`,...d.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  tags: ["open-state"],
  render: function RelativeDateExample() {
    const [phrase, setPhrase] = useState("2일 후");
    const [date, setDate] = useState("2026-05-15");
    return <CalendarField dropdown className="max-w-xs" label="일정 날짜" text={phrase} date={date} onText={next => {
      setPhrase(next);
      const days = /^(\\d{1,3})일 후$/.exec(next);
      if (days) setDate(new Date(Date.UTC(2026, 4, 13 + Number(days[1]))).toISOString().slice(0, 10));
    }} onDate={next => {
      setDate(next);
      setPhrase(formatKo(next));
    }} icon={<CalendarDays aria-hidden />} iconLabel="달력에서 선택" hint={<>게시물이 {formatKo(date)}에 공개됩니다.</>} />;
  }
}`,...l.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "입력칸 모양",
  args: {
    appearance: "field",
    defaultValue: "2026-12-16",
    "aria-label": "시작일"
  },
  parameters: {
    design: figmaDesign(["8475-563", "입력칸 모양"])
  }
}`,...f.parameters?.docs?.source}}};export{u as Birthday,i as DateAndTime,D as Default,f as FieldAppearance,d as InputDate,l as NaturalLanguagePicker,p as Opened,m as Range,Ve as __namedExportsOrder,Ge as default};
