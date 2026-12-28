"""Uygulama simgesi için büyük inek: python simge.py <çıktı.png>"""
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import nesne;from nesne import *
sifir();g=G();inek(g,0);dondur(-math.pi/2*.5);kamera(66,66,33,45,14,sys.argv[1])
