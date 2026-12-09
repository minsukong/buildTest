import{A as d}from"./auth-story-frame-Cknxc8Sv.js";import"./iframe-DCUcEhol.js";import"./preload-helper-PPVm8Dsz.js";import"./button-Dz4jdhi2.js";import"./index-N0acosZN.js";import"./utils-Bk382tBs.js";import"./useButton-RQlxiz1J.js";import"./formatErrorMessage-C8ixQ3c2.js";import"./useRenderElement-Dm8FhVwt.js";import"./dialog-DM6NIi9s.js";import"./stateAttributesMapping-BYBI9zUK.js";import"./index-DAKiOPF1.js";import"./useOnMount-TYAdPdYc.js";import"./createLucideIcon-DH4u4oZR.js";import"./useTimeout-BIf-nWQJ.js";import"./index-D8tNXcOT.js";import"./checkbox-Drw7wnjV.js";import"./useValueChanged-CKCrACc6.js";import"./input-DA-Ecs8L.js";import"./label-D1HaCg3H.js";import"./plus-BqMDFX6u.js";const b={title:"Screens/로그인·회원가입/05 내국인 가입",component:d,parameters:{layout:"fullscreen"}},e={name:"회원가입-내국인1-유형",args:{view:{screen:"member-type"}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2077&m=dev)"}}}},r={name:"회원가입-내국인2-본인확인",args:{view:{screen:"identity"},height:827},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2113&m=dev)"}}}},n={name:"회원가입-내국인3-가입정보존재",args:{view:{screen:"existing-account",maskedId:"bkd****@naka.co.kr",joinedAt:"2020.00.00"}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2155&m=dev)"}}}},s={name:"회원가입-내국인4-가입방법",args:{view:{screen:"signup-method",member:"domestic"}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2180&m=dev)"}}}},o={name:"회원가입-내국인5-ID/PW설정",args:{view:{screen:"credentials",member:"domestic",accountId:"hongildong@gmail.com"}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2220&m=dev)"}}}},m={name:"회원가입-내국인6-약관동의",args:{view:{screen:"terms",member:"domestic",social:!1,accepted:["service","privacy","third-party","overseas"],highlightedTerm:"overseas",documents:{overseas:`개인정보 해외 제3자 제공 동의
약관 내용`}}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2273&m=dev)"}}}},a={name:"회원가입-내국인7-약관동의-약관상세",args:{view:{screen:"terms",member:"domestic",social:!1,accepted:["service","privacy","third-party","overseas"],highlightedTerm:"overseas",documents:{overseas:`개인정보 해외 제3자 제공 동의
약관 내용`},detail:"overseas"}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5397-27085&m=dev)"}}}},i={name:"회원가입-내국인8-추가정보입력",args:{view:{screen:"profile",member:"domestic",details:{accountId:"thelounge@thelounge.co.kr",name:"홍길동",sex:"여",phone:"010-1234-5678"}},height:893},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-22404&m=dev)"}}}},t={name:"회원가입-내국인9-가입완료",args:{view:{screen:"signup-complete",member:"domestic",name:"[#회원명]"}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-22636&m=dev)"}}}},c={name:"회원가입-내국인10-간편비번입력",args:{view:{screen:"pin",mode:"create",filledSlots:3}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5397-27284&m=dev)"}}}},u={name:"회원가입-내국인11-간편비번재입력",args:{view:{screen:"pin",mode:"confirm",filledSlots:3}},parameters:{docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5397-27469&m=dev)"}}}},k=["MemberType","Identity","ExistingAccount","Method","Credentials","Terms","TermsDetails","Profile","Complete","Pin","PinConfirm"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: "회원가입-내국인1-유형",
  args: {
    view: {
      screen: "member-type"
    }
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2077&m=dev)"
      }
    }
  }
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: "회원가입-내국인2-본인확인",
  args: {
    view: {
      screen: "identity"
    },
    height: 827
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2113&m=dev)"
      }
    }
  }
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: "회원가입-내국인3-가입정보존재",
  args: {
    view: {
      screen: "existing-account",
      maskedId: "bkd****@naka.co.kr",
      joinedAt: "2020.00.00"
    }
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2155&m=dev)"
      }
    }
  }
}`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "회원가입-내국인4-가입방법",
  args: {
    view: {
      screen: "signup-method",
      member: "domestic"
    }
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2180&m=dev)"
      }
    }
  }
}`,...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "회원가입-내국인5-ID/PW설정",
  args: {
    view: {
      screen: "credentials",
      member: "domestic",
      accountId: "hongildong@gmail.com"
    }
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2220&m=dev)"
      }
    }
  }
}`,...o.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "회원가입-내국인6-약관동의",
  args: {
    view: {
      screen: "terms",
      member: "domestic",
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
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2273&m=dev)"
      }
    }
  }
}`,...m.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: "회원가입-내국인7-약관동의-약관상세",
  args: {
    view: {
      screen: "terms",
      member: "domestic",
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
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5397-27085&m=dev)"
      }
    }
  }
}`,...a.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: "회원가입-내국인8-추가정보입력",
  args: {
    view: {
      screen: "profile",
      member: "domestic",
      details: {
        accountId: "thelounge@thelounge.co.kr",
        name: "홍길동",
        sex: "여",
        phone: "010-1234-5678"
      }
    },
    height: 893
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-22404&m=dev)"
      }
    }
  }
}`,...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: "회원가입-내국인9-가입완료",
  args: {
    view: {
      screen: "signup-complete",
      member: "domestic",
      name: "[#회원명]"
    }
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5392-22636&m=dev)"
      }
    }
  }
}`,...t.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: "회원가입-내국인10-간편비번입력",
  args: {
    view: {
      screen: "pin",
      mode: "create",
      filledSlots: 3
    }
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5397-27284&m=dev)"
      }
    }
  }
}`,...c.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "회원가입-내국인11-간편비번재입력",
  args: {
    view: {
      screen: "pin",
      mode: "confirm",
      filledSlots: 3
    }
  },
  parameters: {
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5397-27469&m=dev)"
      }
    }
  }
}`,...u.parameters?.docs?.source}}};export{t as Complete,o as Credentials,n as ExistingAccount,r as Identity,e as MemberType,s as Method,c as Pin,u as PinConfirm,i as Profile,m as Terms,a as TermsDetails,k as __namedExportsOrder,b as default};
