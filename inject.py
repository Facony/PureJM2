import zipfile, sys
src, dst, bundle = sys.argv[1], sys.argv[2], sys.argv[3]
data = open(bundle, 'rb').read()
with zipfile.ZipFile(src) as zin, zipfile.ZipFile(dst, 'w', zipfile.ZIP_DEFLATED) as zout:
    for it in zin.infolist():
        zout.writestr(it, data if it.filename == 'assets/index.android.bundle' else zin.read(it.filename))
print('bundle injected:', len(data), 'bytes')
