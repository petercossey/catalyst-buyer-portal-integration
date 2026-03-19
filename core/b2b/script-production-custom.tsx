'use client';

import Script from 'next/script';

import { useB2BAuth } from './use-b2b-auth';
import { useB2BCart } from './use-b2b-cart';

interface Props {
  storeHash: string;
  channelId: string;
  token?: string;
  cartId?: string | null;
  indexScriptSrc: string;
  legacyIndexScriptSrc: string;
  legacyPolyfillsScriptSrc: string;
}

export function ScriptProductionCustom({
  cartId,
  storeHash,
  channelId,
  indexScriptSrc,
  legacyIndexScriptSrc,
  legacyPolyfillsScriptSrc,
  token,
}: Props) {
  useB2BAuth(token);
  useB2BCart(cartId);

  return (
    <>
      <Script id="b2b-config">
        {`
            window.B3 = {
              setting: {
                store_hash: '${storeHash}',
                channel_id: ${channelId},
                platform: 'catalyst',
                cart_url: '/cart',
              }
            }
        `}
      </Script>
      <Script
        crossOrigin="anonymous"
        id="b2b-runtime-module"
        src={indexScriptSrc}
        type="module"
      />
      <Script
        crossOrigin="anonymous"
        id="b2b-runtime-polyfills-legacy"
        noModule
        src={legacyPolyfillsScriptSrc}
      />
      <Script
        crossOrigin="anonymous"
        id="b2b-runtime-legacy"
        noModule
        src={legacyIndexScriptSrc}
      />
    </>
  );
}
