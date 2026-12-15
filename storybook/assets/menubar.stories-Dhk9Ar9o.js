import{r as a,j as e}from"./iframe-BIn2ZaAT.js";import{D as y}from"./dropdown-menu-Qmcr_2-h.js";import{h as v,i as I}from"./MenuTrigger-C3fEGm51.js";import{C as N}from"./CompositeRoot-BTBD53cU.js";import{u as P}from"./useBaseUiId-BZepAkLu.js";import{d as _,e as k,b as z,h as T}from"./FloatingRootStore-hUuehmp5.js";import{s as H,l as U}from"./reason-parts-7awjfhbh.js";import{f as L,a as f}from"./figma-design-gKpLZAP4.js";import{F as V}from"./file-cUxVwEhV.js";import{F as K}from"./folder-open-BVlJAsOO.js";import{S as W}from"./save-CDUYOfLJ.js";import"./preload-helper-PPVm8Dsz.js";import"./icon-D-pRfrLA.js";import"./createLucideIcon-CYXUgMgu.js";import"./plus-8hGqjsbc.js";import"./heart-DtB2EeQe.js";import"./button-BJhuvu6M.js";import"./index-N0acosZN.js";import"./utils-Bk382tBs.js";import"./Button-DLPrcHcc.js";import"./useButton-oXETqxLm.js";import"./floating-ui.utils.dom-BG9UcII5.js";import"./useRenderElement-Dde1lTFf.js";import"./useControlled-BQmrYWJj.js";import"./MenuCheckboxItem-BMXpB8Jn.js";import"./useCompositeListItem-DtQaQeuI.js";import"./useOpenChangeComplete-B3rUn55j.js";import"./useAnimationFrame-fWO8uPhy.js";import"./useOnMount-DY8VRsji.js";import"./index-sSvX94-k.js";import"./getFiniteAnimations-9ZGB5sL_.js";import"./shadowDom-BEX6fnx1.js";import"./safePolygon-DXaOXEFM.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-BDApyTKF.js";import"./element-MDa70L-M.js";import"./constants-M0vQPnEJ.js";import"./env-BqL7ZbKB.js";import"./shared-BwuzQDa5.js";import"./useValueAsRef-BDNgnpNE.js";import"./event-DtnnZ48M.js";import"./useClick-DyXvFICl.js";import"./MenuItem-bdABNdyu.js";import"./ToolbarRootContext-hHjT-Dls.js";import"./composite-C8QzqxOH.js";import"./usePositioner-DruXZghI.js";import"./composite-ubP-atM2.js";import"./DirectionContext-BOihYZox.js";import"./useOpenInteractionType-DBlYiihr.js";import"./engine-DgEYdLxV.js";import"./useValueChanged-V6X-uVKo.js";import"./inertValue-CsiahBQs.js";import"./useTriggerFocusGuards-3znOku4Q.js";import"./useAnchoredPopupScrollLock-cXZ-qiYN.js";import"./getHighlightReason-W8jTk5r6.js";import"./usePopupHandleStore-DRiBFghJ.js";import"./index-CFourzTa.js";import"./getPseudoElementBounds-Db0YSWhz.js";import"./CompositeItem-CrSdsZE5.js";import"./useCompositeItem-BUFrPWdc.js";import"./useFocus-CyxIYP4F.js";import"./isElementDisabled-CwHw_lZC.js";import"./visuallyHidden-BsIGJQ4u.js";const G="data-has-submenu-open",q={hasSubmenuOpen(t){return t?{[G]:""}:null}},Y=a.forwardRef(function(r,o){const{orientation:n="horizontal",loopFocus:u=!0,render:s,className:B,modal:C=!0,disabled:x=!1,id:M,style:F,...j}=r,[S,D]=a.useState(null),[d,w]=a.useState(!1),g=P(M),A={orientation:n,modal:C,hasSubmenuOpen:d},E=a.useRef(!1),R=a.useMemo(()=>({contentElement:S,setContentElement:D,setHasSubmenuOpen:w,hasSubmenuOpen:d,modal:C,disabled:x,orientation:n,allowMouseUpTriggerRef:E,rootId:g}),[S,d,C,x,n,g]);return e.jsx(v.Provider,{value:R,children:e.jsx(_,{children:e.jsx($,{children:e.jsx(N,{render:s,className:B,style:F,state:A,stateAttributesMapping:q,refs:[o,D],props:[{role:"menubar",id:g,"aria-orientation":n},j],orientation:n,loopFocus:u,enableHomeAndEndKeys:!0,highlightItemOnHover:d})})})})});function $(t){const r=k(),{events:o}=z(),n=I();return a.useEffect(()=>{function u(s){!s.nodeId||s.parentNodeId!==r||(s.open?n.hasSubmenuOpen||n.setHasSubmenuOpen(!0):s.reason!==H&&s.reason!==U&&n.setHasSubmenuOpen(!1))}return o.on("menuopenchange",u),()=>{o.off("menuopenchange",u)}},[o,r,n]),e.jsx(T,{id:r,children:t.children})}function c({menus:t}){return e.jsx(Y,{className:"inline-flex min-h-8 w-72 max-w-full items-center gap-1 rounded-lg border px-1",children:t.map(r=>e.jsx(y,{...r,menubar:!0},r.label))})}c.__docgenInfo={description:"",methods:[],displayName:"Menubar",props:{menus:{required:!0,tsType:{name:"Array",elements:[{name:"ReactComponentProps",raw:"React.ComponentProps<typeof DropdownMenu>",elements:[{name:"DropdownMenu"}]}],raw:"React.ComponentProps<typeof DropdownMenu>[]"},description:""}}};const{fn:h}=__STORYBOOK_MODULE_TEST__,sn={title:"Components/K–N/Menubar",tags:["autodocs"],parameters:{design:L("5843-4827","Menubar · 컴포넌트 가이드"),docs:{description:{component:"데스크톱 화면에서 여러 명령 메뉴를 한 줄로 제공할 때 사용합니다."}}}};function O({open:t}){const[r,o]=a.useState(!1),[n,u]=a.useState(!0);return e.jsx(c,{menus:[{label:"View",defaultOpen:t,actions:[{label:"Always Show Bookmarks Bar",checked:r,run:()=>o(!r)},{label:"Always Show Full URLs",checked:n,run:()=>u(!n)},{label:"New Incognito Window",disabled:!0},{label:"Reload",shortcut:"⌘R",separatorBefore:!0,run:h()},{label:"Force Reload",shortcut:"⇧⌘R",run:h()}]},{label:"Format",actions:[{label:"굵게",run:h()}]}]})}const b={render:()=>e.jsx(O,{})},i={tags:["open-state"],render:()=>e.jsx(O,{open:!0})},l={tags:["open-state"],render:function(){const[r,o]=a.useState("Andy");return e.jsx(c,{menus:[{label:"프로필",defaultOpen:!0,actions:[{label:"프로필",radioGroup:{value:r,onChange:o,options:["Andy","Benoit","Luis"].map(n=>({label:n}))}},{label:"편집",separatorBefore:!0},{label:"프로필 추가…"}]},{label:"테마",actions:[{label:"라이트"},{label:"다크"}]}]})}},p={tags:["open-state"],render:()=>e.jsx(c,{menus:[{label:"파일",defaultOpen:!0,actions:[{label:"공유",children:[{label:"이메일"}]},{label:"인쇄…",shortcut:"⌘P"}]},{label:"편집",actions:[{label:"복사"}]}]})},m={tags:["open-state"],render:()=>e.jsx(c,{menus:[{label:"파일",defaultOpen:!0,actions:[{label:"새 파일",icon:e.jsx(V,{size:16}),shortcut:"⌘N"},{label:"폴더 열기",icon:e.jsx(K,{size:16})},{label:"저장",icon:e.jsx(W,{size:16}),shortcut:"⌘S"}]},{label:"더 보기",actions:[{label:"설정"}]}]})};i.parameters={...i.parameters,design:f(["5843-4851","Menubar"])};l.parameters={...l.parameters,design:f(["5851-13823","라디오 버튼"])};p.parameters={...p.parameters,design:f(["5851-13834","하위 메뉴"])};m.parameters={...m.parameters,design:f(["5851-13845","아이콘 포함"])};const un=["Default","Open","Radio","Submenu","WithIcons"];b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <Example />
}`,...b.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  tags: ["open-state"],
  render: () => <Example open />
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  tags: ["open-state"],
  render: function Profiles() {
    const [value, setValue] = useState("Andy");
    return <Menubar menus={[{
      label: "프로필",
      defaultOpen: true,
      actions: [{
        label: "프로필",
        radioGroup: {
          value,
          onChange: setValue,
          options: ["Andy", "Benoit", "Luis"].map(label => ({
            label
          }))
        }
      }, {
        label: "편집",
        separatorBefore: true
      }, {
        label: "프로필 추가…"
      }]
    }, {
      label: "테마",
      actions: [{
        label: "라이트"
      }, {
        label: "다크"
      }]
    }]} />;
  }
}`,...l.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  tags: ["open-state"],
  render: () => <Menubar menus={[{
    label: "파일",
    defaultOpen: true,
    actions: [{
      label: "공유",
      children: [{
        label: "이메일"
      }]
    }, {
      label: "인쇄…",
      shortcut: "⌘P"
    }]
  }, {
    label: "편집",
    actions: [{
      label: "복사"
    }]
  }]} />
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  tags: ["open-state"],
  render: () => <Menubar menus={[{
    label: "파일",
    defaultOpen: true,
    actions: [{
      label: "새 파일",
      icon: <File size={16} />,
      shortcut: "⌘N"
    }, {
      label: "폴더 열기",
      icon: <FolderOpen size={16} />
    }, {
      label: "저장",
      icon: <Save size={16} />,
      shortcut: "⌘S"
    }]
  }, {
    label: "더 보기",
    actions: [{
      label: "설정"
    }]
  }]} />
}`,...m.parameters?.docs?.source}}};export{b as Default,i as Open,l as Radio,p as Submenu,m as WithIcons,un as __namedExportsOrder,sn as default};
