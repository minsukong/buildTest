import{r as o,j as r}from"./iframe-mvuPDFBi.js";import{B as S}from"./button-D65gMDHJ.js";import{C as s}from"./calendar-CPpK0Jyq.js";import{I as v}from"./input-group-BmVp07XI.js";import{L as b}from"./label-COgN728P.js";import{a as D,f as m}from"./figma-design-r11OZ9PX.js";import{c as j}from"./createLucideIcon-DYf8vGWY.js";import"./preload-helper-PPVm8Dsz.js";import"./index-N0acosZN.js";import"./utils-Bk382tBs.js";import"./Button-l3ZTOwYb.js";import"./useButton-Cqh5Oigy.js";import"./floating-ui.utils.dom-CsWCMhL8.js";import"./useRenderElement-TZDNAfox.js";import"./icon-Km-n2jwC.js";import"./trash-By9wMKu6.js";import"./plus-3fc-0hm1.js";import"./heart-DlPQaZEs.js";const k={name:"clock-2",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 6v6l4-2",key:"1r2kuh"}]]};k.node;const E=j(k),q={title:"Components/C/Calendar",tags:["autodocs"],parameters:{design:D("5843-1621","Calendar · 컴포넌트 가이드"),docs:{description:{component:"월 단위 날짜 배치와 선택 가능한 날짜를 보여줍니다. 예시는 오늘을 2026-02-23으로 고정해 Figma와 같은 상태로 비교합니다."}}}},d="2026-02-23",i={render:function(){const[e,a]=o.useState("2026-02-10");return r.jsx(s,{today:d,value:e,onChange:a})}},c={render:function(){const[e,a]=o.useState({from:"2026-02-09",to:"2026-02-13"});function t(u){e.to||u<e.from?a({from:u}):a({from:e.from,to:u})}return r.jsx(s,{today:d,range:e,onChange:t,months:2,minimumWeeks:4,defaultMonth:"2026-01-01"})}},l={render:function(){const[e,a]=o.useState("2026-02-10");return r.jsx(s,{today:d,value:e,onChange:a,captionLayout:"dropdown"})}},N=[["오늘","2026-02-10"],["내일","2026-02-11"],["3일 후","2026-02-13"],["1주 후","2026-02-17"],["2주 후","2026-02-24"]],p={render:function(){const[e,a]=o.useState("2026-02-10");return r.jsx(s,{today:d,value:e,onChange:a,footer:r.jsx("div",{className:"-m-3 flex flex-wrap gap-2 rounded-b-lg bg-muted p-3",children:N.map(([t,u])=>r.jsx(S,{size:"xs",variant:"secondary",className:"min-w-[30%] flex-1","aria-pressed":e===u,onClick:()=>a(u),children:t},t))})})}};function h({label:n,defaultValue:e}){const a=o.useId();return r.jsxs("div",{className:"grid gap-2",children:[r.jsx(b,{htmlFor:a,children:n}),r.jsxs(v,{children:[r.jsx(E,{"aria-hidden":!0,className:"text-muted-foreground"}),r.jsx("input",{id:a,type:"time",step:1,defaultValue:e,className:"[&::-webkit-calendar-picker-indicator]:hidden"})]})]})}const g={render:function(){const[e,a]=o.useState("2026-02-23");return r.jsx(s,{today:d,value:e,onChange:a,footer:r.jsxs(r.Fragment,{children:[r.jsx(h,{label:"시작 시간",defaultValue:"10:30:00"}),r.jsx(h,{label:"종료 시간",defaultValue:"12:30:00"})]})})}},f={render:function(){const[e,a]=o.useState("2026-02-09"),t=Array.from({length:15},(u,y)=>`2026-02-${String(12+y).padStart(2,"0")}`);return r.jsx(s,{today:d,value:e,onChange:a,bookedDates:t,minimumWeeks:4})}},C={render:function(){const[e,a]=o.useState({from:"2026-02-07",to:"2026-02-17"});return r.jsx(s,{today:d,range:e,onChange:t=>a(e.to||t<e.from?{from:t}:{from:e.from,to:t}),captionLayout:"dropdown",cellSize:"large",dayNote:()=>"$100",minimumWeeks:4})}},x={render:function(){const[e,a]=o.useState("2026-02-26");return r.jsx(s,{today:d,value:e,onChange:a,weekNumbers:!0,minimumWeeks:4})}};i.parameters={...i.parameters,design:m(["5851-5764","기본"])};c.parameters={...c.parameters,design:m(["5851-5826","날짜 범위 달력"])};l.parameters={...l.parameters,design:m(["5851-5941","월과 연도 선택"])};p.parameters={...p.parameters,design:m(["5851-6003","사전 설정"])};g.parameters={...g.parameters,design:m(["5851-6065","날짜와 시간 선택"])};f.parameters={...f.parameters,design:m(["5851-6121","예약된 날짜"])};C.parameters={...C.parameters,design:m(["5851-6168","사용자 지정 셀 크기"])};x.parameters={...x.parameters,design:m(["5851-6221","주차 표시"])};const H=["Default","Range","MonthAndYear","Presets","DateAndTime","Booked","CustomCellSize","WeekNumbers"];i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: function Example() {
    const [date, setDate] = useState("2026-02-10");
    return <Calendar today={today} value={date} onChange={setDate} />;
  }
}`,...i.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: function RangeExample() {
    const [range, setRange] = useState<{
      from: string;
      to?: string;
    }>({
      from: "2026-02-09",
      to: "2026-02-13"
    });
    function select(date: string) {
      if (range.to || date < range.from) setRange({
        from: date
      });else setRange({
        from: range.from,
        to: date
      });
    }
    return <Calendar today={today} range={range} onChange={select} months={2} minimumWeeks={4} defaultMonth="2026-01-01" />;
  }
}`,...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: function MonthAndYearExample() {
    const [date, setDate] = useState("2026-02-10");
    return <Calendar today={today} value={date} onChange={setDate} captionLayout="dropdown" />;
  }
}`,...l.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: function PresetsExample() {
    const [value, setValue] = useState("2026-02-10");
    return <Calendar today={today} value={value} onChange={setValue} footer={<div className="-m-3 flex flex-wrap gap-2 rounded-b-lg bg-muted p-3">{presets.map(([label, date]) => <Button key={label} size="xs" variant="secondary" className="min-w-[30%] flex-1" aria-pressed={value === date} onClick={() => setValue(date)}>{label}</Button>)}</div>} />;
  }
}`,...p.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: function DateAndTimeExample() {
    const [value, setValue] = useState("2026-02-23");
    return <Calendar today={today} value={value} onChange={setValue} footer={<>
      <TimeField label="시작 시간" defaultValue="10:30:00" />
      <TimeField label="종료 시간" defaultValue="12:30:00" />
    </>} />;
  }
}`,...g.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: function BookedExample() {
    const [date, setDate] = useState("2026-02-09");
    const booked = Array.from({
      length: 15
    }, (_, i) => \`2026-02-\${String(12 + i).padStart(2, "0")}\`);
    return <Calendar today={today} value={date} onChange={setDate} bookedDates={booked} minimumWeeks={4} />;
  }
}`,...f.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: function CustomCellExample() {
    const [range, setRange] = useState<{
      from: string;
      to?: string;
    }>({
      from: "2026-02-07",
      to: "2026-02-17"
    });
    return <Calendar today={today} range={range} onChange={date => setRange(range.to || date < range.from ? {
      from: date
    } : {
      from: range.from,
      to: date
    })} captionLayout="dropdown" cellSize="large" dayNote={() => "$100"} minimumWeeks={4} />;
  }
}`,...C.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: function WeekNumbersExample() {
    const [value, setValue] = useState("2026-02-26");
    return <Calendar today={today} value={value} onChange={setValue} weekNumbers minimumWeeks={4} />;
  }
}`,...x.parameters?.docs?.source}}};export{f as Booked,C as CustomCellSize,g as DateAndTime,i as Default,l as MonthAndYear,p as Presets,c as Range,x as WeekNumbers,H as __namedExportsOrder,q as default};
