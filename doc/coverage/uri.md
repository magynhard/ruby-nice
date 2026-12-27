# URI Coverage Matrix

Generated from Ruby 4.0 method list. **Ported:** 56 (56 exact, 0 differs) | **Open:** 0 | **Native:** 0 | **Not portable:** 12 | **Portable coverage:** 100%

| Ruby | JS | Ruby mirror | Status | Note |
| --- | --- | --- | --- | --- |
| `URI.decode_uri_component` | `decodeUriComponent()` | – | ✅ ported |  |
| `URI.decode_www_form` | `decodeWwwForm()` | – | ✅ ported |  |
| `URI.decode_www_form_component` | `decodeWwwFormComponent()` | – | ✅ ported |  |
| `URI.encode_uri_component` | `encodeUriComponent()` | – | ✅ ported |  |
| `URI.encode_www_form` | `encodeWwwForm()` | – | ✅ ported |  |
| `URI.encode_www_form_component` | `encodeWwwFormComponent()` | – | ✅ ported |  |
| `URI.extract` | `extract()` | – | ✅ ported |  |
| `URI.for` | `for()` | – | ✅ ported |  |
| `URI.get_encoding` | `getEncoding()` | – | ✅ ported |  |
| `URI.join` | `join()` | – | ✅ ported |  |
| `URI.parse` | `parse()` | – | ✅ ported |  |
| `URI.regexp` | `regexp()` | – | ✅ ported |  |
| `URI.scheme_list` | `schemeList()` | – | ✅ ported |  |
| `URI.split` | `split()` | – | ✅ ported |  |
| `URI#absolute` | `absolute()` | – | ✅ ported |  |
| `URI#absolute?` | `isAbsolute()` | – | ✅ ported |  |
| `URI#authority` | `getAuthority()` | – | ✅ ported |  |
| `URI#component` | `getComponent()` | – | ✅ ported |  |
| `URI#decoded_password` | `getDecodedPassword()` | – | ✅ ported |  |
| `URI#decoded_user` | `getDecodedUser()` | – | ✅ ported |  |
| `URI#default_port` | `getDefaultPort()` | – | ✅ ported |  |
| `URI#fragment` | `getFragment()` | – | ✅ ported |  |
| `URI#fragment=` | `setFragment()` | – | ✅ ported |  |
| `URI#hierarchical?` | `isHierarchical()` | – | ✅ ported |  |
| `URI#host` | `getHost()` | – | ✅ ported |  |
| `URI#host=` | `setHost()` | – | ✅ ported |  |
| `URI#hostname` | `getHostname()` | – | ✅ ported |  |
| `URI#hostname=` | `setHostname()` | – | ✅ ported |  |
| `URI#merge` | `merge()` | – | ✅ ported |  |
| `URI#merge!` | `mergeBang()` | – | ✅ ported |  |
| `URI#normalize` | `normalize()` | – | ✅ ported |  |
| `URI#normalize!` | `normalizeBang()` | – | ✅ ported |  |
| `URI#opaque` | `getOpaque()` | – | ✅ ported |  |
| `URI#opaque=` | `setOpaque()` | – | ✅ ported |  |
| `URI#password` | `getPassword()` | – | ✅ ported |  |
| `URI#password=` | `setPassword()` | – | ✅ ported |  |
| `URI#path` | `getPath()` | – | ✅ ported |  |
| `URI#path=` | `setPath()` | – | ✅ ported |  |
| `URI#port` | `getPort()` | – | ✅ ported |  |
| `URI#port=` | `setPort()` | – | ✅ ported |  |
| `URI#query` | `getQuery()` | – | ✅ ported |  |
| `URI#query=` | `setQuery()` | – | ✅ ported |  |
| `URI#registry` | `getRegistry()` | – | ✅ ported |  |
| `URI#registry=` | `setRegistry()` | – | ✅ ported |  |
| `URI#relative?` | `isRelative()` | – | ✅ ported |  |
| `URI#route_from` | `routeFrom()` | – | ✅ ported |  |
| `URI#route_to` | `routeTo()` | – | ✅ ported |  |
| `URI#scheme` | `getScheme()` | – | ✅ ported |  |
| `URI#scheme=` | `setScheme()` | – | ✅ ported |  |
| `URI#select` | `select()` | – | ✅ ported |  |
| `URI#to_s` | `toS()` | – | ✅ ported |  |
| `URI#to_str` | `toStr()` | – | ✅ ported |  |
| `URI#user` | `getUser()` | – | ✅ ported |  |
| `URI#user=` | `setUser()` | – | ✅ ported |  |
| `URI#userinfo` | `getUserinfo()` | – | ✅ ported |  |
| `URI#userinfo=` | `setUserinfo()` | – | ✅ ported |  |
| `URI.const_missing` | – | – | 🚫 not portable | Ruby constant autoloading hook |
| `URI.parser=` | – | – | 🚫 not portable | Ruby URI parser replacement hook |
| `URI.register_scheme` | – | – | 🚫 not portable | Ruby URI scheme subclass registry |
| `URI#-` | – | – | 🚫 not portable | Ruby operator |
| `URI#+` | – | – | 🚫 not portable | Ruby operator |
| `URI#==` | – | – | 🚫 not portable | Ruby operator |
| `URI#coerce` | – | – | 🚫 not portable | Ruby numeric/URI coercion protocol |
| `URI#eql?` | – | – | 🚫 not portable | Ruby Hash equality protocol |
| `URI#find_proxy` | – | – | 🚫 not portable | OS environment/system proxy lookup |
| `URI#hash` | – | – | 🚫 not portable | Ruby Hash key hashing |
| `URI#inspect` | – | – | 🚫 not portable | Ruby debug representation |
| `URI#parser` | – | – | 🚫 not portable | Ruby URI parser object |
