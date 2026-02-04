import React, { useState } from "react";
import { requestAccount } from "../services/web3Service";
import Button from "./Button";

const ConnectWallet = () => {
  const [account, setAccount] = useState("");

  const connect = async () => {
    try {
      const acc = await requestAccount();
      setAccount(acc);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      {account ? (
        <p>Connected: {account}</p>
      ) : (
        <Button onClick={connect}>Connect Wallet</Button>
      )}
    </div>
  );
};

export default ConnectWallet;