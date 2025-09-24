import { generateMnemonic, mnemonicToSeed, mnemonicToSeedSync } from "bip39";
import nacl from "tweetnacl";
import { Keypair } from "@solana/web3.js";
import { derivePath } from "ed25519-hd-key";
const mnemonic = "style pledge stadium over rigid fine cheap dance waste intact mix adjust";
console.log(mnemonic);
const seed = mnemonicToSeedSync(mnemonic);
console.log(seed);
for (let i = 0; i < 4; i++) {
    const path = `m/44'/501'/${i}'/0'`;
    const derivedSeed = derivePath(path, seed.toString("hex")).key;
    const secret = nacl.sign.keyPair.fromSeed(derivedSeed).secretKey;
    console.log(Keypair.fromSecretKey(secret).publicKey.toBase58());
}
//# sourceMappingURL=index.js.map