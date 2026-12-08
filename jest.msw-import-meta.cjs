const { pathToFileURL } = require('node:url');

const interceptorFile = /[/\\]node_modules[/\\]@mswjs[/\\]interceptors[/\\]lib[/\\]node[/\\]/;

// The Node interceptor loads its parser WASM relative to import.meta.url.
// Expo's Jest preset otherwise rewrites it to a mobile bundle URL.
module.exports = ({ types: t }) => ({
  visitor: {
    MemberExpression(path, state) {
      const { object, property, computed } = path.node;
      const filename = state.filename;
      if (
        filename &&
        interceptorFile.test(filename) &&
        !computed &&
        t.isIdentifier(property, { name: 'url' }) &&
        t.isMetaProperty(object) &&
        object.meta.name === 'import' &&
        object.property.name === 'meta'
      ) {
        path.replaceWith(t.stringLiteral(pathToFileURL(filename).href));
      }
    },
  },
});
