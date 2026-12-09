import{A as i}from"./auth-story-frame-B9i1ez58.js";import"./iframe-n8-5BlII.js";import"./preload-helper-PPVm8Dsz.js";import"./button-DSBaLLi8.js";import"./index-N0acosZN.js";import"./utils-Bk382tBs.js";import"./useButton-BkYqLpFs.js";import"./formatErrorMessage-BYM6X0QR.js";import"./useRenderElement-BikIgTeM.js";import"./sheet-eMVyU01j.js";import"./createLucideIcon-Bjax1ymN.js";import"./useTimeout-B7cDk-PX.js";import"./useOnMount-DgmCAbDi.js";import"./stateAttributesMapping-DW7JGwzD.js";import"./index-A-EuN0BU.js";import"./index-DGmjKyB6.js";import"./checkbox-pSWbnoOi.js";import"./useValueChanged-D15vsscO.js";import"./input-CKtQYizz.js";import"./label-D224Kx4A.js";import"./plus-DqMNyAtq.js";const J={title:"Screens/로그인·회원가입/06 외국인 가입",component:i,parameters:{layout:"fullscreen"}},e={name:"회원가입-외국인1-유형",args:{view:{screen:"member-type"}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-22722&m=dev)"}}}},r={name:"회원가입-외국인2-방식",args:{view:{screen:"signup-method",member:"foreign"}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-22978&m=dev)"}}}},o={name:"회원가입-외국인3-ID/PW설정",args:{view:{screen:"credentials",member:"foreign",accountId:"hongildong@gmail.com"}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2709&m=dev)"}}}},n={name:"회원가입-외국인4-약관동의",args:{view:{screen:"terms",member:"foreign",social:!1,accepted:["service","privacy","third-party","overseas"],highlightedTerm:"overseas",documents:{overseas:`개인정보 해외 제3자 제공 동의
약관 내용`}}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-23136&m=dev)"}}}},s={name:"회원가입-외국인5-약관동의-약관상세",args:{view:{screen:"terms",member:"foreign",social:!1,accepted:["service","privacy","third-party","overseas"],highlightedTerm:"overseas",documents:{overseas:`개인정보 해외 제3자 제공 동의
약관 내용`},detail:"overseas"}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5403-27953&m=dev)"}}}},m={name:"회원가입-외국인6-추가정보입력",args:{view:{screen:"profile",member:"foreign",details:{accountId:"thelounge@thelounge.co.kr"}}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-23406&m=dev)"}}}},a={name:"회원가입-외국인7-가입완료",args:{view:{screen:"signup-complete",member:"foreign",name:"[#회원명]"}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-23803&m=dev)"}}}},K=["MemberType","Method","Credentials","Terms","TermsDetails","Profile","Complete"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: "회원가입-외국인1-유형",
  args: {
    view: {
      screen: "member-type"
    }
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-22722&m=dev)"
      }
    }
  }
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: "회원가입-외국인2-방식",
  args: {
    view: {
      screen: "signup-method",
      member: "foreign"
    }
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-22978&m=dev)"
      }
    }
  }
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "회원가입-외국인3-ID/PW설정",
  args: {
    view: {
      screen: "credentials",
      member: "foreign",
      accountId: "hongildong@gmail.com"
    }
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2709&m=dev)"
      }
    }
  }
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: "회원가입-외국인4-약관동의",
  args: {
    view: {
      screen: "terms",
      member: "foreign",
      social: false,
      accepted: ["service", "privacy", "third-party", "overseas"],
      highlightedTerm: "overseas",
      documents: {
        overseas: "개인정보 해외 제3자 제공 동의\\n약관 내용"
      }
    }
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-23136&m=dev)"
      }
    }
  }
}`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "회원가입-외국인5-약관동의-약관상세",
  args: {
    view: {
      screen: "terms",
      member: "foreign",
      social: false,
      accepted: ["service", "privacy", "third-party", "overseas"],
      highlightedTerm: "overseas",
      documents: {
        overseas: "개인정보 해외 제3자 제공 동의\\n약관 내용"
      },
      detail: "overseas"
    }
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5403-27953&m=dev)"
      }
    }
  }
}`,...s.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "회원가입-외국인6-추가정보입력",
  args: {
    view: {
      screen: "profile",
      member: "foreign",
      details: {
        accountId: "thelounge@thelounge.co.kr"
      }
    }
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-23406&m=dev)"
      }
    }
  }
}`,...m.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: "회원가입-외국인7-가입완료",
  args: {
    view: {
      screen: "signup-complete",
      member: "foreign",
      name: "[#회원명]"
    }
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-23803&m=dev)"
      }
    }
  }
}`,...a.parameters?.docs?.source}}};export{a as Complete,o as Credentials,e as MemberType,r as Method,m as Profile,n as Terms,s as TermsDetails,K as __namedExportsOrder,J as default};
