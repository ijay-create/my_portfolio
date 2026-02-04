import { ethers } from 'ethers';

/**
 * Returns a BrowserProvider (ethers v6) if injected wallet present.
 * Otherwise null.
 */
export const getProvider = () => {
  if (typeof window === 'undefined') return null;
  if (!window.ethereum) return null;
  return new ethers.BrowserProvider(window.ethereum);
};

/**
 * Request account access from wallet (MetaMask).
 * Returns the first account (address).
 */
export const requestAccount = async () => {
  if (!window.ethereum) throw new Error('No crypto wallet found. Install MetaMask.');
  const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
  return accounts[0];
};

/**
 * Sign a message and return signature + address.
 */
export const signMessage = async (message = 'Sign-in to portfolio') => {
  const provider = getProvider();
  if (!provider) throw new Error('Wallet provider not found.');
  const signer = await provider.getSigner();
  const address = await signer.getAddress();
  const sig = await signer.signMessage(message);
  return { address, sig };
};