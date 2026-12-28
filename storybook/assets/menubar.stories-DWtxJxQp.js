import{r as a,j as e}from"./iframe-BMOFWW1G.js";import{D as y}from"./dropdown-menu-BaNAp_r7.js";import{h as v,i as I}from"./MenuTrigger-CVd0XzOe.js";import{C as N}from"./CompositeRoot-BrUTpQ2u.js";import{u as P}from"./useBaseUiId-B2Qsa9kL.js";import{d as _,e as k,b as z,h as T}from"./FloatingRootStore-Bslq8Enm.js";import{s as H,l as U}from"./reason-parts-D8kgqIue.js";import{f as L,a as f}from"./figma-design-gKpLZAP4.js";import{F as V}from"./file-C5R6AzXa.js";import{F as K}from"./folder-open-C80UOPPZ.js";import{S as W}from"./save--2VTOTZl.js";import"./preload-helper-PPVm8Dsz.js";import"./icon-BMzbuAxn.js";import"./createLucideIcon-DeU_-GEf.js";import"./plus-CXtrf8o8.js";import"./heart-P_Q7JTAu.js";import"./button-Dkno9CyF.js";import"./index-N0acosZN.js";import"./utils-Bk382tBs.js";import"./Button-Ck2r-KRL.js";import"./useButton-BSibgcKL.js";import"./floating-ui.utils.dom-dn0MnhOD.js";import"./useRenderElement-D3ATE0Qj.js";import"./layer-state-Oa2CCCOa.js";import"./useControlled-BeexqcJB.js";import"./MenuCheckboxItem-t1yi5PJO.js";import"./useCompositeListItem-CzRT7TEX.js";import"./useOpenChangeComplete-BBvWzS5r.js";import"./useAnimationFrame-HmAQjdiu.js";import"./useOnMount-rxqUMVjf.js";import"./index-BzQeI3Ph.js";import"./getFiniteAnimations-9ZGB5sL_.js";import"./shadowDom-DRM1QR49.js";import"./safePolygon-CJf0zRHn.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-DDYE7hnj.js";import"./element-DD2xM2VX.js";import"./constants-M0vQPnEJ.js";import"./env-BqL7ZbKB.js";import"./shared-BwuzQDa5.js";import"./useValueAsRef-B-FHzch6.js";import"./event-DtnnZ48M.js";import"./useClick-CWsGQUYE.js";import"./MenuItem-DsZNHJF4.js";import"./ToolbarRootContext-DAmPM_eA.js";import"./composite-BdEbkL0A.js";import"./usePositioner-DfglO70K.js";import"./composite-Cnc3xdX4.js";import"./DirectionContext-CK8WPiHz.js";import"./useOpenInteractionType-DnAYO6C2.js";import"./engine-DgEYdLxV.js";import"./useValueChanged-De3cSM8R.js";import"./inertValue-Dh_qekjw.js";import"./useTriggerFocusGuards-DhYphjzW.js";import"./useAnchoredPopupScrollLock-BQ1iU3x4.js";import"./getHighlightReason-CXcRyTc1.js";import"./usePopupHandleStore-vyOxko4d.js";import"./index-BTT0L7KM.js";import"./getPseudoElementBounds-D0u4se8f.js";import"./CompositeItem-l6zSftht.js";import"./useCompositeItem-B9w9vtQd.js";import"./useFocus-DeyvQWkj.js";import"./isElementDisabled-CwHw_lZC.js";import"./visuallyHidden-BsIGJQ4u.js";const G="data-has-submenu-open",q={hasSubmenuOpen(t){return t?{[G]:""}:null}},Y=a.forwardRef(function(r,o){const{orientation:n="horizontal",loopFocus:u=!0,render:s,className:B,modal:C=!0,disabled:x=!1,id:M,style:F,...j}=r,[S,D]=a.useState(null),[d,w]=a.useState(!1),g=P(M),A={orientation:n,modal:C,hasSubmenuOpen:d},E=a.useRef(!1),R=a.useMemo(()=>({contentElement:S,setContentElement:D,setHasSubmenuOpen:w,hasSubmenuOpen:d,modal:C,disabled:x,orientation:n,allowMouseUpTriggerRef:E,rootId:g}),[S,d,C,x,n,g]);return e.jsx(v.Provider,{value:R,children:e.jsx(_,{children:e.jsx($,{children:e.jsx(N,{render:s,className:B,style:F,state:A,stateAttributesMapping:q,refs:[o,D],props:[{role:"menubar",id:g,"aria-orientation":n},j],orientation:n,loopFocus:u,enableHomeAndEndKeys:!0,highlightItemOnHover:d})})})})});function $(t){const r=k(),{events:o}=z(),n=I();return a.useEffect(()=>{function u(s){!s.nodeId||s.parentNodeId!==r||(s.open?n.hasSubmenuOpen||n.setHasSubmenuOpen(!0):s.reason!==H&&s.reason!==U&&n.setHasSubmenuOpen(!1))}return o.on("menuopenchange",u),()=>{o.off("menuopenchange",u)}},[o,r,n]),e.jsx(T,{id:r,children:t.children})}function c({menus:t}){return e.jsx(Y,{className:"inline-flex min-h-8 w-72 max-w-full items-center gap-1 rounded-lg border px-1",children:t.map(r=>e.jsx(y,{...r,menubar:!0},r.label))})}c.__docgenInfo={description:"",methods:[],displayName:"Menubar",props:{menus:{required:!0,tsType:{name:"Array",elements:[{name:"ReactComponentProps",raw:"React.ComponentProps<typeof DropdownMenu>",elements:[{name:"DropdownMenu"}]}],raw:"React.ComponentProps<typeof DropdownMenu>[]"},description:""}}};const{fn:h}=__STORYBOOK_MODULE_TEST__,un={title:"Components/K–N/Menubar",tags:["autodocs"],parameters:{design:L("5843-4827","Menubar · 컴포넌트 가이드"),docs:{description:{component:"데스크톱 화면에서 여러 명령 메뉴를 한 줄로 제공할 때 사용합니다."}}}};function O({open:t}){const[r,o]=a.useState(!1),[n,u]=a.useState(!0);return e.jsx(c,{menus:[{label:"View",defaultOpen:t,actions:[{label:"Always Show Bookmarks Bar",checked:r,run:()=>o(!r)},{label:"Always Show Full URLs",checked:n,run:()=>u(!n)},{label:"New Incognito Window",disabled:!0},{label:"Reload",shortcut:"⌘R",separatorBefore:!0,run:h()},{label:"Force Reload",shortcut:"⇧⌘R",run:h()}]},{label:"Format",actions:[{label:"굵게",run:h()}]}]})}const b={render:()=>e.jsx(O,{})},i={tags:["open-state"],render:()=>e.jsx(O,{open:!0})},l={tags:["open-state"],render:function(){const[r,o]=a.useState("Andy");return e.jsx(c,{menus:[{label:"프로필",defaultOpen:!0,actions:[{label:"프로필",radioGroup:{value:r,onChange:o,options:["Andy","Benoit","Luis"].map(n=>({label:n}))}},{label:"편집",separatorBefore:!0},{label:"프로필 추가…"}]},{label:"테마",actions:[{label:"라이트"},{label:"다크"}]}]})}},p={tags:["open-state"],render:()=>e.jsx(c,{menus:[{label:"파일",defaultOpen:!0,actions:[{label:"공유",children:[{label:"이메일"}]},{label:"인쇄…",shortcut:"⌘P"}]},{label:"편집",actions:[{label:"복사"}]}]})},m={tags:["open-state"],render:()=>e.jsx(c,{menus:[{label:"파일",defaultOpen:!0,actions:[{label:"새 파일",icon:e.jsx(V,{size:16}),shortcut:"⌘N"},{label:"폴더 열기",icon:e.jsx(K,{size:16})},{label:"저장",icon:e.jsx(W,{size:16}),shortcut:"⌘S"}]},{label:"더 보기",actions:[{label:"설정"}]}]})};i.parameters={...i.parameters,design:f(["5843-4851","Menubar"])};l.parameters={...l.parameters,design:f(["5851-13823","라디오 버튼"])};p.parameters={...p.parameters,design:f(["5851-13834","하위 메뉴"])};m.parameters={...m.parameters,design:f(["5851-13845","아이콘 포함"])};const ln=["Default","Open","Radio","Submenu","WithIcons"];b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
}`,...m.parameters?.docs?.source}}};export{b as Default,i as Open,l as Radio,p as Submenu,m as WithIcons,ln as __namedExportsOrder,un as default};
