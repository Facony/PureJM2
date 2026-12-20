const path = require('path');
const fs = require('fs');
const NM = path.resolve(__dirname, '..', 'node_modules');

// metro-resolver 0.59 原生 resolve（供 fallback）
const metroResolver = require(path.join(NM, 'metro-resolver'));

module.exports = {
  projectRoot: path.resolve(__dirname),
  watchFolders: [path.resolve(__dirname), NM],
  resolver: {
    sourceExts: ['js', 'json'],
    assetExts: ['png', 'jpg', 'jpeg', 'gif', 'webp', 'ttf', 'otf'],
    resolveRequest: (context, moduleName, platform) => {
      // bare specifier → 解析到 NM 下的包
      if (!moduleName.startsWith('.') && !path.isAbsolute(moduleName)) {
        const parts = moduleName.split('/');
        const pkg = moduleName.startsWith('@') ? parts.slice(0,2).join('/') : parts[0];
        const rest = moduleName.startsWith('@') ? parts.slice(2).join('/') : parts.slice(1).join('/');
        const pkgDir = path.join(NM, pkg);
        if (fs.existsSync(pkgDir)) {
          const target = rest ? path.join(pkgDir, rest) : pkgDir;
          if (fs.existsSync(target)) {
            if (fs.statSync(target).isDirectory()) {
              // 目录 → 找 package.json main 或 index.js
              const pkgJsonPath = path.join(target, 'package.json');
              let mainFile = 'index.js';
              if (fs.existsSync(pkgJsonPath)) {
                const pj = JSON.parse(fs.readFileSync(pkgJsonPath, 'utf8'));
                mainFile = pj.main || pj['react-native'] || 'index.js';
              }
              const candidates = [mainFile, mainFile + '.js', mainFile + path.sep + 'index.js', 'index.js'];
              for (const cand of candidates) {
                const p = path.join(target, cand);
                if (fs.existsSync(p) && fs.statSync(p).isFile()) return { type: 'sourceFile', filePath: p };
              }
            } else {
              return { type: 'sourceFile', filePath: target };
            }
          }
          // 有扩展名的具体文件（如 .png/.js）
          const withExt = target + path.extname(moduleName);
          if (fs.existsSync(withExt)) return { type: 'sourceFile', filePath: withExt };
        }
      }
      // 相对路径 fallback：metro-resolver 0.59
      const dirName = path.dirname(context.originModulePath || __dirname);
      const resolved = metroResolver.resolve(
        Object.assign({}, context, { resolveRequest: undefined, originModulePath: context.originModulePath, dirExists: p => fs.existsSync(p) && fs.statSync(p).isDirectory(), fileExists: p => fs.existsSync(p) && fs.statSync(p).isFile() }),
        moduleName,
        platform
      );
      return resolved;
    },
  },
  transformer: {
    assetRegistryPath: 'react-native/Libraries/Image/AssetRegistry',
    babelTransformerPath: path.join(NM, 'metro-react-native-babel-transformer'),
    getTransformOptions: async () => ({
      transform: { experimentalImportSupport: false, inlineRequires: false },
    }),
  },
  serializer: {
    getPolyfills: () => require(path.join(NM, 'react-native', 'rn-get-polyfills.js'))(),
  },
};
