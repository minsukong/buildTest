import{r as t,j as e}from"./iframe-mvuPDFBi.js";import{B as ee}from"./layer-state-BrUCKD95.js";import{M as te}from"./dropdown-menu-BtPiN-kv.js";import{a as re}from"./useBaseUiId-Dr1lWj2C.js";import{C as ne,j as oe,M as ue,k as ae,e as se,l as ie,c as le,b as ce,d as pe}from"./MenuTrigger-BqH1gx0D.js";import{a as me}from"./addEventListener-C7Nm7Zds.js";import{o as G}from"./owner-CvMgaIeV.js";import{u as I}from"./useTimeout-NQjxe_Vj.js";import{a as de}from"./useRenderElement-TZDNAfox.js";import{c as X,d as Ce,t as fe}from"./reason-parts-COhfK_sE.js";import{l as be}from"./FloatingRootStore-D67TNLSb.js";import{g as V,c as w}from"./shadowDom-Wi_2bNvk.js";import{s as he}from"./event-DtnnZ48M.js";import{a as ge,f as p}from"./figma-design-r11OZ9PX.js";import{P as Be}from"./icon-Km-n2jwC.js";import{S as De}from"./share-fAClexua.js";import{T as Z}from"./trash-By9wMKu6.js";import{C as Re}from"./copy-BkMeTPho.js";import{S as xe,C as ve}from"./scissors-pv2sd0TV.js";import"./preload-helper-PPVm8Dsz.js";import"./button-D65gMDHJ.js";import"./index-N0acosZN.js";import"./utils-Bk382tBs.js";import"./Button-l3ZTOwYb.js";import"./useButton-Cqh5Oigy.js";import"./floating-ui.utils.dom-CsWCMhL8.js";import"./useControlled-aCpUUKPs.js";import"./MenuCheckboxItem-BB-MHd1R.js";import"./useCompositeListItem-BE0gcnXn.js";import"./useOpenChangeComplete-CHDuCxQY.js";import"./useAnimationFrame-Di9IvmtG.js";import"./useOnMount-CE6B0PkI.js";import"./index-a-AVEN1j.js";import"./getFiniteAnimations-9ZGB5sL_.js";import"./safePolygon-2e2BMHWa.js";import"./element-b4SP-NJ9.js";import"./constants-M0vQPnEJ.js";import"./env-BqL7ZbKB.js";import"./shared-BwuzQDa5.js";import"./useValueAsRef-R1IX2wX4.js";import"./useClick-dZQp8VUA.js";import"./MenuItem-BRG8KGxz.js";import"./ToolbarRootContext-BHUeLMle.js";import"./composite-B962pjl6.js";import"./usePositioner-CAzXj5aC.js";import"./composite-BmB_0w7w.js";import"./DirectionContext-sJO78CDK.js";import"./useOpenInteractionType-E0SIgRsi.js";import"./engine-DgEYdLxV.js";import"./useValueChanged-CHkjzrv0.js";import"./inertValue-D0za6VG1.js";import"./useTriggerFocusGuards-CpvAb2gU.js";import"./useAnchoredPopupScrollLock-BsqRzju6.js";import"./getHighlightReason-Krf4U7lB.js";import"./usePopupHandleStore-BrtJHqVH.js";import"./index-C2XANC-M.js";import"./getPseudoElementBounds-LvhSxnbP.js";import"./CompositeItem-CirUb3g_.js";import"./useCompositeItem-6d_Mhc_G.js";import"./useFocus-c_aZ6Kw0.js";import"./visuallyHidden-BsIGJQ4u.js";import"./createLucideIcon-DYf8vGWY.js";import"./plus-3fc-0hm1.js";import"./heart-DlPQaZEs.js";function Se(d){const[u,m]=t.useState({getBoundingClientRect(){return DOMRect.fromRect({width:0,height:0,x:0,y:0})}}),C=t.useRef(null),a=t.useRef(null),l=t.useRef(null),S=t.useRef(null),P=t.useRef(!0),E=t.useRef(null),A=re(),k=t.useMemo(()=>({anchor:u,setAnchor:m,actionsRef:l,backdropRef:C,internalBackdropRef:a,positionerRef:S,allowMouseUpTriggerRef:P,initialCursorPointRef:E,rootId:A}),[u,A]);return e.jsx(ne.Provider,{value:k,children:e.jsx(oe.Provider,{value:void 0,children:e.jsx(ue,{...d})})})}const Y=500,Ae=t.forwardRef(function(u,m){const{render:C,className:a,style:l,...S}=u,{setAnchor:P,actionsRef:E,internalBackdropRef:A,backdropRef:k,positionerRef:W,allowMouseUpTriggerRef:F,initialCursorPointRef:H,rootId:z}=ae(!1),{store:O}=se(!1),K=O.useState("open"),y=O.useState("disabled"),T=t.useRef(null),M=t.useRef(null),L=I(),_=I(),j=t.useRef(!1),q=t.useRef(null);function U(r,o,n){const c=n.type.startsWith("touch");H.current={x:r,y:o},P({getBoundingClientRect(){return DOMRect.fromRect({width:c?10:0,height:c?10:0,x:r,y:o})}}),j.current=!1,E.current?.setOpen(!0,X(fe,n)),_.start(Y,()=>{j.current=!0})}function J(r){if(y)return;F.current=!0,he(r),U(r.clientX,r.clientY,r.nativeEvent);const o=G(T.current);q.current?.abort();const n=new AbortController;q.current=n,o.addEventListener("mouseup",c=>{if(F.current=!1,!j.current)return;_.clear(),j.current=!1;const s=V(c);w(W.current,s)||z&&s&&ie(s)===z||E.current?.setOpen(!1,X(Ce,c))},{once:!0,signal:n.signal})}function f(){L.clear(),M.current=null}function Q(r){if(y){f();return}if(F.current=!1,r.touches.length!==1){f();return}r.stopPropagation();const o=r.touches[0],n={x:o.clientX,y:o.clientY};M.current=n,L.start(Y,()=>{U(n.x,n.y,r.nativeEvent)})}function $(r){if(r.touches.length!==1){f();return}if(L.isStarted()&&M.current){const o=r.touches[0],n=10,c=Math.abs(o.clientX-M.current.x),s=Math.abs(o.clientY-M.current.y);(c>n||s>n)&&f()}}return t.useEffect(()=>()=>{q.current?.abort()},[]),t.useEffect(()=>{function r(n){if(y)return;const s=V(n);(w(T.current,s)||w(A.current,s)||w(k.current,s))&&n.preventDefault()}const o=G(T.current);return me(o,"contextmenu",r)},[k,y,A]),de("div",u,{state:{open:K},ref:[T,m],props:[{onContextMenu:J,onTouchStart:Q,onTouchMove:$,onTouchEnd:f,onTouchCancel:f,style:{WebkitTouchCallout:"none"}},S],stateAttributesMapping:be})}),Me=le;function i({label:d,actions:u}){return e.jsxs(Se,{children:[e.jsx(Ae,{tabIndex:0,className:"grid h-24 w-64 max-w-full place-items-center rounded-lg border border-dashed px-3 text-center text-sm text-muted-foreground focus-visible:ring-2",children:d}),e.jsxs(ce,{children:[e.jsx(ee,{}),e.jsx(Me,{className:"z-50",children:e.jsx(pe,{className:"tlds-popup !w-[13rem] !gap-0 !p-1",children:e.jsx(te,{actions:u})})})]})]})}i.__docgenInfo={description:"",methods:[],displayName:"ContextMenu",props:{label:{required:!0,tsType:{name:"string"},description:""},actions:{required:!0,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:`{
  label: string;
  run?: () => void;
  disabled?: boolean;
  shortcut?: string;
  icon?: React.ReactNode;
  destructive?: boolean;
  groupLabel?: string;
  radioGroup?: { value: string; onChange: (value: string) => void; options: { label: string; icon?: React.ReactNode }[] };
  checked?: boolean;
  separatorBefore?: boolean;
  children?: DropdownAction[];
}`,signature:{properties:[{key:"label",value:{name:"string",required:!0}},{key:"run",value:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}},required:!1}},{key:"disabled",value:{name:"boolean",required:!1}},{key:"shortcut",value:{name:"string",required:!1}},{key:"icon",value:{name:"ReactReactNode",raw:"React.ReactNode",required:!1}},{key:"destructive",value:{name:"boolean",required:!1}},{key:"groupLabel",value:{name:"string",required:!1}},{key:"radioGroup",value:{name:"signature",type:"object",raw:"{ value: string; onChange: (value: string) => void; options: { label: string; icon?: React.ReactNode }[] }",signature:{properties:[{key:"value",value:{name:"string",required:!0}},{key:"onChange",value:{name:"signature",type:"function",raw:"(value: string) => void",signature:{arguments:[{type:{name:"string"},name:"value"}],return:{name:"void"}},required:!0}},{key:"options",value:{name:"Array",elements:[{name:"signature",type:"object",raw:"{ label: string; icon?: React.ReactNode }",signature:{properties:[{key:"label",value:{name:"string",required:!0}},{key:"icon",value:{name:"ReactReactNode",raw:"React.ReactNode",required:!1}}]}}],raw:"{ label: string; icon?: React.ReactNode }[]",required:!0}}]},required:!1}},{key:"checked",value:{name:"boolean",required:!1}},{key:"separatorBefore",value:{name:"boolean",required:!1}},{key:"children",value:{name:"Array",elements:[{name:"DropdownAction"}],raw:"DropdownAction[]",required:!1}}]}}],raw:"DropdownAction[]"},description:""}}};const{fn:N}=__STORYBOOK_MODULE_TEST__,Ot={title:"Components/C/Context Menu",component:i,tags:["autodocs"],args:{label:"오른쪽 클릭 또는 Shift + F10",actions:[{label:"Back",run:N()},{label:"Forward",run:N(),disabled:!0},{label:"Reload",run:N()}]},parameters:{design:ge("5843-2347","Context Menu · 컴포넌트 가이드")}},b={},h={render:()=>e.jsx(i,{label:"오른쪽 클릭 또는 Shift + F10",actions:[{label:"복사",shortcut:"⌘C"},{label:"잘라내기",shortcut:"⌘X"},{label:"도구 더 보기",children:[{label:"개발자 도구"}]}]})},g={render:()=>e.jsx(i,{label:"오른쪽 클릭 또는 Shift + F10",actions:[{label:"뒤로",shortcut:"⌘["},{label:"앞으로",shortcut:"⌘]",disabled:!0},{label:"다시 불러오기",shortcut:"⌘R"},{label:"저장",shortcut:"⌘S",separatorBefore:!0},{label:"다른 이름으로 저장…",shortcut:"⇧⌘S"}]})},B={render:()=>e.jsx(i,{label:"오른쪽 클릭 또는 Shift + F10",actions:[{label:"새 파일",groupLabel:"파일",shortcut:"⌘N"},{label:"파일 열기",shortcut:"⌘O"},{label:"저장",shortcut:"⌘S"},{label:"실행 취소",groupLabel:"편집",shortcut:"⌘Z",separatorBefore:!0},{label:"다시 실행",shortcut:"⇧⌘Z"},{label:"잘라내기",shortcut:"⌘X",separatorBefore:!0},{label:"복사",shortcut:"⌘C"},{label:"붙여넣기",shortcut:"⌘V"},{label:"삭제",shortcut:"⌫",destructive:!0,separatorBefore:!0}]})},D={render:()=>e.jsx(i,{label:"오른쪽 클릭 또는 Shift + F10",actions:[{label:"복사",icon:e.jsx(Re,{size:16})},{label:"잘라내기",icon:e.jsx(xe,{size:16})},{label:"붙여넣기",icon:e.jsx(ve,{size:16})},{label:"삭제",icon:e.jsx(Z,{size:16}),destructive:!0,separatorBefore:!0}]})},R={render:()=>e.jsx(i,{label:"오른쪽 클릭 또는 Shift + F10",actions:[{label:"편집",icon:e.jsx(Be,{size:16})},{label:"공유",icon:e.jsx(De,{size:16})},{label:"삭제",icon:e.jsx(Z,{size:16}),destructive:!0,separatorBefore:!0}]})},x={render:function(){const[u,m]=t.useState([]),C=["북마크 표시줄 표시","전체 URL 표시","개발자 도구 표시"];return e.jsx(i,{label:"오른쪽 클릭 또는 Shift + F10",actions:C.map(a=>({label:a,checked:u.includes(a),run:()=>m(l=>l.includes(a)?l.filter(S=>S!==a):[...l,a])}))})}},v={render:function(){const[u,m]=t.useState("Pedro Duarte"),[C,a]=t.useState("라이트");return e.jsx(i,{label:"오른쪽 클릭 또는 Shift + F10",actions:[{label:"사람",groupLabel:"사람",radioGroup:{value:u,onChange:m,options:[{label:"Pedro Duarte"},{label:"Colm Tuite"}]}},{label:"테마",groupLabel:"테마",separatorBefore:!0,radioGroup:{value:C,onChange:a,options:["라이트","다크","시스템"].map(l=>({label:l}))}}]})}};b.parameters={...b.parameters,design:p(["5843-2371","Context menu"])};h.parameters={...h.parameters,design:p(["5851-9328","하위 메뉴"])};g.parameters={...g.parameters,design:p(["5851-9336","단축키"])};B.parameters={...B.parameters,design:p(["5851-9348","그룹 목록"])};D.parameters={...D.parameters,design:p(["5851-9370","아이콘"])};R.parameters={...R.parameters,design:p(["5851-9403","위험 동작"])};x.parameters={...x.parameters,design:p(["5851-9381","체크박스"])};v.parameters={...v.parameters,design:p(["5851-9389","라디오 버튼"])};const _t=["Default","Submenu","Shortcuts","Groups","Icons","Destructive","Checkboxes","Radio"];b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:"{}",...b.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => <ContextMenu label="오른쪽 클릭 또는 Shift + F10" actions={[{
    label: "복사",
    shortcut: "⌘C"
  }, {
    label: "잘라내기",
    shortcut: "⌘X"
  }, {
    label: "도구 더 보기",
    children: [{
      label: "개발자 도구"
    }]
  }]} />
}`,...h.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <ContextMenu label="오른쪽 클릭 또는 Shift + F10" actions={[{
    label: "뒤로",
    shortcut: "⌘["
  }, {
    label: "앞으로",
    shortcut: "⌘]",
    disabled: true
  }, {
    label: "다시 불러오기",
    shortcut: "⌘R"
  }, {
    label: "저장",
    shortcut: "⌘S",
    separatorBefore: true
  }, {
    label: "다른 이름으로 저장…",
    shortcut: "⇧⌘S"
  }]} />
}`,...g.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => <ContextMenu label="오른쪽 클릭 또는 Shift + F10" actions={[{
    label: "새 파일",
    groupLabel: "파일",
    shortcut: "⌘N"
  }, {
    label: "파일 열기",
    shortcut: "⌘O"
  }, {
    label: "저장",
    shortcut: "⌘S"
  }, {
    label: "실행 취소",
    groupLabel: "편집",
    shortcut: "⌘Z",
    separatorBefore: true
  }, {
    label: "다시 실행",
    shortcut: "⇧⌘Z"
  }, {
    label: "잘라내기",
    shortcut: "⌘X",
    separatorBefore: true
  }, {
    label: "복사",
    shortcut: "⌘C"
  }, {
    label: "붙여넣기",
    shortcut: "⌘V"
  }, {
    label: "삭제",
    shortcut: "⌫",
    destructive: true,
    separatorBefore: true
  }]} />
}`,...B.parameters?.docs?.source}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => <ContextMenu label="오른쪽 클릭 또는 Shift + F10" actions={[{
    label: "복사",
    icon: <Copy size={16} />
  }, {
    label: "잘라내기",
    icon: <Scissors size={16} />
  }, {
    label: "붙여넣기",
    icon: <ClipboardPaste size={16} />
  }, {
    label: "삭제",
    icon: <Trash size={16} />,
    destructive: true,
    separatorBefore: true
  }]} />
}`,...D.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: () => <ContextMenu label="오른쪽 클릭 또는 Shift + F10" actions={[{
    label: "편집",
    icon: <Pencil size={16} />
  }, {
    label: "공유",
    icon: <Share size={16} />
  }, {
    label: "삭제",
    icon: <Trash size={16} />,
    destructive: true,
    separatorBefore: true
  }]} />
}`,...R.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: function CheckboxMenu() {
    const [checked, setChecked] = useState<string[]>([]);
    const options = ["북마크 표시줄 표시", "전체 URL 표시", "개발자 도구 표시"];
    return <ContextMenu label="오른쪽 클릭 또는 Shift + F10" actions={options.map(label => ({
      label,
      checked: checked.includes(label),
      run: () => setChecked(values => values.includes(label) ? values.filter(value => value !== label) : [...values, label])
    }))} />;
  }
}`,...x.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: function RadioMenu() {
    const [value, setValue] = useState("Pedro Duarte");
    const [theme, setTheme] = useState("라이트");
    return <ContextMenu label="오른쪽 클릭 또는 Shift + F10" actions={[{
      label: "사람",
      groupLabel: "사람",
      radioGroup: {
        value,
        onChange: setValue,
        options: [{
          label: "Pedro Duarte"
        }, {
          label: "Colm Tuite"
        }]
      }
    }, {
      label: "테마",
      groupLabel: "테마",
      separatorBefore: true,
      radioGroup: {
        value: theme,
        onChange: setTheme,
        options: ["라이트", "다크", "시스템"].map(label => ({
          label
        }))
      }
    }]} />;
  }
}`,...v.parameters?.docs?.source}}};export{x as Checkboxes,b as Default,R as Destructive,B as Groups,D as Icons,v as Radio,g as Shortcuts,h as Submenu,_t as __namedExportsOrder,Ot as default};
