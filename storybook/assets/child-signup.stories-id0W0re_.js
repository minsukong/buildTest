import{A as c}from"./auth-story-frame-D4uXi9QT.js";import"./iframe-BeQ79Q35.js";import"./preload-helper-PPVm8Dsz.js";import"./button-1WtpPHX-.js";import"./index-N0acosZN.js";import"./utils-Bk382tBs.js";import"./useButton-DCmPlPrz.js";import"./formatErrorMessage-TfQHdZsR.js";import"./useRenderElement-oVDwfIY8.js";import"./dialog-Df4BjZhO.js";import"./stateAttributesMapping-BjrU7Yww.js";import"./index-Dp0oFtli.js";import"./useOnMount-DIOSB-s4.js";import"./createLucideIcon-Ck7oL0-Q.js";import"./useTimeout-C83qowTF.js";import"./index-C-a1-B6l.js";import"./checkbox-e8MHk1QT.js";import"./useValueChanged-0E1RtbtA.js";import"./input-BKhsU4IR.js";import"./label-BGBp8kZG.js";import"./plus-DqOeOBpp.js";const U={title:"Screens/로그인·회원가입/07 어린이 가입",component:c,parameters:{layout:"fullscreen"}},e={name:"회원가입-어린이1-유형",args:{view:{screen:"member-type"}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2956&m=dev)"}}}},r={name:"회원가입-어린이2-방식",args:{view:{screen:"signup-method",member:"child"}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2992&m=dev)"}}}},n={name:"회원가입-외국인3-ID/PW 설정",args:{view:{screen:"credentials",member:"child",accountId:"hongildong@gmail.com"}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-24037&m=dev)"}}}},o={name:"회원가입-어린이4-약관동의",args:{view:{screen:"terms",member:"child",social:!1,accepted:["service","privacy","third-party","overseas"],highlightedTerm:"overseas",documents:{overseas:`개인정보 해외 제3자 제공 동의
약관 내용`}}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-24139&m=dev)"}}}},s={name:"회원가입-어린이5-약관동의-약관상세",args:{view:{screen:"terms",member:"child",social:!1,accepted:["service","privacy","third-party","overseas"],highlightedTerm:"overseas",documents:{overseas:`개인정보 해외 제3자 제공 동의
약관 내용`},detail:"overseas"}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5403-28538&m=dev)"}}}},a={name:"회원가입-어린이6-보호자정보입력",args:{view:{screen:"guardian",email:"hong@gmail.com"}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-3145&m=dev)"}}}},m={name:"회원가입-어린이7-보호자결제동의",args:{view:{screen:"guardian",email:"hong@gmail.com",consentOpen:!0,consentChecked:!0}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-24565&m=dev)"}}}},i={name:"회원가입-어린이8-보호자본인확인",args:{view:{screen:"identity",subject:"guardian"},height:827},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-3265&m=dev)"}}}},t={name:"회원가입-어린이9-추가정보입력",args:{view:{screen:"profile",member:"child",details:{accountId:"thelounge@thelounge.co.kr",guardian:{name:"박광남",phone:"010-1234-5678",email:"thelounge@thelounge.co.kr"}}},height:1067},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-24964&m=dev)"}}}},u={name:"회원가입-어린이10-가입완료",args:{view:{screen:"signup-complete",member:"child",name:"[#회원명]"}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-22550&m=dev)"}}}},b=["MemberType","Method","Credentials","Terms","TermsDetails","Guardian","Consent","Identity","Profile","Complete"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: "회원가입-어린이1-유형",
  args: {
    view: {
      screen: "member-type"
    }
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2956&m=dev)"
      }
    }
  }
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: "회원가입-어린이2-방식",
  args: {
    view: {
      screen: "signup-method",
      member: "child"
    }
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2992&m=dev)"
      }
    }
  }
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: "회원가입-외국인3-ID/PW 설정",
  args: {
    view: {
      screen: "credentials",
      member: "child",
      accountId: "hongildong@gmail.com"
    }
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-24037&m=dev)"
      }
    }
  }
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "회원가입-어린이4-약관동의",
  args: {
    view: {
      screen: "terms",
      member: "child",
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
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-24139&m=dev)"
      }
    }
  }
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "회원가입-어린이5-약관동의-약관상세",
  args: {
    view: {
      screen: "terms",
      member: "child",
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
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5403-28538&m=dev)"
      }
    }
  }
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: "회원가입-어린이6-보호자정보입력",
  args: {
    view: {
      screen: "guardian",
      email: "hong@gmail.com"
    }
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-3145&m=dev)"
      }
    }
  }
}`,...a.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "회원가입-어린이7-보호자결제동의",
  args: {
    view: {
      screen: "guardian",
      email: "hong@gmail.com",
      consentOpen: true,
      consentChecked: true
    }
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-24565&m=dev)"
      }
    }
  }
}`,...m.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: "회원가입-어린이8-보호자본인확인",
  args: {
    view: {
      screen: "identity",
      subject: "guardian"
    },
    height: 827
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-3265&m=dev)"
      }
    }
  }
}`,...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: "회원가입-어린이9-추가정보입력",
  args: {
    view: {
      screen: "profile",
      member: "child",
      details: {
        accountId: "thelounge@thelounge.co.kr",
        guardian: {
          name: "박광남",
          phone: "010-1234-5678",
          email: "thelounge@thelounge.co.kr"
        }
      }
    },
    height: 1067
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-24964&m=dev)"
      }
    }
  }
}`,...t.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "회원가입-어린이10-가입완료",
  args: {
    view: {
      screen: "signup-complete",
      member: "child",
      name: "[#회원명]"
    }
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-22550&m=dev)"
      }
    }
  }
}`,...u.parameters?.docs?.source}}};export{u as Complete,m as Consent,n as Credentials,a as Guardian,i as Identity,e as MemberType,r as Method,t as Profile,o as Terms,s as TermsDetails,b as __namedExportsOrder,U as default};
