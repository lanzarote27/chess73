#!/usr/bin/env python3
"""Firma un APK (esquema v2). Uso: firmar.py clave.p12 archivo-con-contraseña entrada.apk salida.apk"""
import sys,struct,hashlib
from cryptography.hazmat.primitives.serialization import pkcs12,Encoding,PublicFormat
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.asymmetric import padding
ks,pw,src,dst=sys.argv[1:]
key,cert,_=pkcs12.load_key_and_certificates(open(ks,'rb').read(),open(pw).read().strip().encode())
z=open(src,'rb').read();e=z.rindex(b'PK\x05\x06');cd,=struct.unpack_from('<I',z,e+16)
lp=lambda b:struct.pack('<I',len(b))+b
D=[hashlib.sha256(b'\xa5'+struct.pack('<I',len(c))+c).digest() for part in(z[:cd],z[cd:e],z[e:]) for i in range(0,len(part),1<<20) for c in[part[i:i+(1<<20)]]]
top=hashlib.sha256(b'\x5a'+struct.pack('<I',len(D))+b''.join(D)).digest();A=struct.pack('<I',0x0103)
sd=lp(lp(A+lp(top)))+lp(lp(cert.public_bytes(Encoding.DER)))+lp(b'')
sig=key.sign(sd,padding.PKCS1v15(),hashes.SHA256())
signer=lp(sd)+lp(lp(A+lp(sig)))+lp(key.public_key().public_bytes(Encoding.DER,PublicFormat.SubjectPublicKeyInfo))
v=struct.pack('<I',0x7109871a)+lp(lp(signer));pair=struct.pack('<Q',len(v))+v;n=struct.pack('<Q',len(pair)+24)
blk=n+pair+n+b'APK Sig Block 42';eo=bytearray(z[e:]);struct.pack_into('<I',eo,16,cd+len(blk))
open(dst,'wb').write(z[:cd]+blk+z[cd:e]+bytes(eo));print('firmado',dst)
