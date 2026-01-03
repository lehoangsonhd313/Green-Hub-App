import "./index.scss";
import {bgLogin} from "@app/config/images";
import {ForgotPassword} from "@module/login/ForgotPassword";
import {SignIn} from "@module/login/SignIn";
import Image from "next/image";
import React, {useState} from "react";

export function Login(): JSX.Element {
  const [tab, setTab] = useState("signIn");

  const tabList = {
    signIn: {
      component: SignIn,
    },
    forgotPassword: {
      component: ForgotPassword,
    },
  };

  const ActiveComponent = tabList[tab as keyof typeof tabList].component;

  return (
    <div className="relative w-screen h-screen overflow-hidden">
      {/* Background Banner */}
      <Image
        src={bgLogin}
        alt="login-banner"
        fill
        priority
        className="object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 flex items-center justify-center bg-black/20">
        <div className="login-card">
          {React.createElement(ActiveComponent, {
            changeTab: setTab,
          })}
        </div>
      </div>
    </div>
  );
}
