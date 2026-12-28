import{A as u}from"./auth-story-frame-DGa6Owm-.js";const{fireEvent:i,within:m}=__STORYBOOK_MODULE_TEST__,d={title:"Screens/로그인·회원가입/D 비밀번호 찾기",component:u,parameters:{layout:"fullscreen",docs:{description:{component:"Figma 로그인·회원가입 최종본(2026-12-28, 페이지 5029-45347)의 화면 번호 순서."}}}},e={name:"D-1 휴대폰 번호로 찾기",args:{view:{screen:"recovery",kind:"reset-password",channel:"phone",verification:{step:"request",values:{accountId:"honggd@gmail.com",name:"홍길동",contact:"010 1234 5678"}}}},parameters:{ia:["FO-MEM-A030100"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-1498&m=dev)"}}}},n={name:"D-2 휴대폰 번호-인증번호 확인",args:{view:{screen:"recovery",kind:"reset-password",channel:"phone",verification:{step:"verify",destination:{accountId:"honggd@gmail.com",name:"홍길동",contact:"01012345678"},code:"431174",remainingSeconds:252}}},parameters:{ia:["FO-MEM-A030100"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-1569&m=dev)"}}}},o={name:"D-3 새 비밀번호 설정",args:{view:{screen:"recovery",kind:"reset-password",channel:"phone",verification:{step:"reset",accountId:"[#아이디]"}}},parameters:{ia:["FO-MEM-A030201"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-1733&m=dev)"}}}},a={name:"D-4 새 비밀번호-입력 오류",args:{view:{screen:"recovery",kind:"reset-password",channel:"phone",verification:{step:"reset",accountId:"[#아이디]"}}},play:async({canvasElement:c})=>{const t=m(c);await i.input(t.getByLabelText(/^새 비밀번호\*?$/,{selector:"input"}),{target:{value:"review123"}}),await i.input(t.getByLabelText(/^새 비밀번호 확인\*?$/,{selector:"input"}),{target:{value:"review124"}})},parameters:{ia:["FO-MEM-A030201"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=8134-21837&m=dev)"}}}},r={name:"D-5 비밀번호 재설정 완료",args:{view:{screen:"recovery",kind:"reset-password",channel:"phone",verification:{step:"complete"}}},parameters:{ia:["FO-MEM-A030202"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2054&m=dev)"}}}},s={name:"D-6 SNS 가입 계정 알림",args:{view:{screen:"recovery",kind:"reset-password",channel:"phone",verification:{step:"verify",destination:{accountId:"honggd@gmail.com",name:"홍길동",contact:"01012345678"},code:"431174",remainingSeconds:252},notice:{title:"이미 가입한 계정입니다",message:`[카카오]로 가입한 회원입니다.
SNS 로그인을 이용해주세요.`,confirmLabel:"로그인하러 가기",onConfirmAction:"back-to-login"}}},parameters:{ia:["FO-MEM-A030100"],docs:{description:{story:"[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=8134-34630&m=dev)"}}}},p=["PhoneRequest","PhoneVerify","Reset","ResetInvalid","Complete","SocialAccount"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: "D-1 휴대폰 번호로 찾기",
  args: {
    view: {
      "screen": "recovery",
      "kind": "reset-password",
      "channel": "phone",
      "verification": {
        "step": "request",
        "values": {
          "accountId": "honggd@gmail.com",
          "name": "홍길동",
          "contact": "010 1234 5678"
        }
      }
    }
  },
  parameters: {
    ia: ["FO-MEM-A030100"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-1498&m=dev)"
      }
    }
  }
}`,...e.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: "D-2 휴대폰 번호-인증번호 확인",
  args: {
    view: {
      "screen": "recovery",
      "kind": "reset-password",
      "channel": "phone",
      "verification": {
        "step": "verify",
        "destination": {
          "accountId": "honggd@gmail.com",
          "name": "홍길동",
          "contact": "01012345678"
        },
        "code": "431174",
        "remainingSeconds": 252
      }
    }
  },
  parameters: {
    ia: ["FO-MEM-A030100"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-1569&m=dev)"
      }
    }
  }
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "D-3 새 비밀번호 설정",
  args: {
    view: {
      "screen": "recovery",
      "kind": "reset-password",
      "channel": "phone",
      "verification": {
        "step": "reset",
        "accountId": "[#아이디]"
      }
    }
  },
  parameters: {
    ia: ["FO-MEM-A030201"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-1733&m=dev)"
      }
    }
  }
}`,...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: "D-4 새 비밀번호-입력 오류",
  args: {
    view: {
      "screen": "recovery",
      "kind": "reset-password",
      "channel": "phone",
      "verification": {
        "step": "reset",
        "accountId": "[#아이디]"
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await fireEvent.input(canvas.getByLabelText(/^새 비밀번호\\*?$/, {
      selector: "input"
    }), {
      target: {
        value: "review123"
      }
    });
    await fireEvent.input(canvas.getByLabelText(/^새 비밀번호 확인\\*?$/, {
      selector: "input"
    }), {
      target: {
        value: "review124"
      }
    });
  },
  parameters: {
    ia: ["FO-MEM-A030201"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=8134-21837&m=dev)"
      }
    }
  }
}`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: "D-5 비밀번호 재설정 완료",
  args: {
    view: {
      "screen": "recovery",
      "kind": "reset-password",
      "channel": "phone",
      "verification": {
        "step": "complete"
      }
    }
  },
  parameters: {
    ia: ["FO-MEM-A030202"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=5032-2054&m=dev)"
      }
    }
  }
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "D-6 SNS 가입 계정 알림",
  args: {
    view: {
      "screen": "recovery",
      "kind": "reset-password",
      "channel": "phone",
      "verification": {
        "step": "verify",
        "destination": {
          "accountId": "honggd@gmail.com",
          "name": "홍길동",
          "contact": "01012345678"
        },
        "code": "431174",
        "remainingSeconds": 252
      },
      "notice": {
        "title": "이미 가입한 계정입니다",
        "message": "[카카오]로 가입한 회원입니다.\\nSNS 로그인을 이용해주세요.",
        "confirmLabel": "로그인하러 가기",
        "onConfirmAction": "back-to-login"
      }
    }
  },
  parameters: {
    ia: ["FO-MEM-A030100"],
    docs: {
      description: {
        story: "[Figma 원본](https://www.figma.com/design/1Qe6U3JD2oHDmofvcKr4ho/TLDS3.0?node-id=8134-34630&m=dev)"
      }
    }
  }
}`,...s.parameters?.docs?.source}}};const D=Object.freeze(Object.defineProperty({__proto__:null,Complete:r,PhoneRequest:e,PhoneVerify:n,Reset:o,ResetInvalid:a,SocialAccount:s,__namedExportsOrder:p,default:d},Symbol.toStringTag,{value:"Module"}));export{D as _};
