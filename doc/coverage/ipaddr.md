# IPAddr Coverage Matrix

Generated from Ruby 4.0 method list. **Ported:** 33 (31 exact, 2 differs) | **Open:** 0 | **Native:** 0 | **Not portable:** 13 | **Portable coverage:** 100%

| Ruby | JS | Ruby mirror | Status | Note |
| --- | --- | --- | --- | --- |
| `IPAddr.new_ntoh` | `newNtoh()` | – | ✅ ported |  |
| `IPAddr.ntop` | `ntop()` | – | ✅ ported |  |
| `IPAddr#as_json` | `asJson()` | – | ✅ ported |  |
| `IPAddr#cidr` | `cidr()` | – | ✅ ported |  |
| `IPAddr#family` | `getFamily()` | – | ⚠️ ported (differs) | See `src/ruby-nice/ipaddr.js` |
| `IPAddr#hton` | `hton()` | – | ✅ ported |  |
| `IPAddr#include?` | `isInclude()` | – | ✅ ported |  |
| `IPAddr#ip6_arpa` | `ip6Arpa()` | – | ✅ ported |  |
| `IPAddr#ip6_int` | `ip6Int()` | – | ✅ ported |  |
| `IPAddr#ipv4_compat` | `ipv4Compat()` | – | ✅ ported |  |
| `IPAddr#ipv4_compat?` | `isIpv4Compat()` | – | ✅ ported |  |
| `IPAddr#ipv4_mapped` | `ipv4Mapped()` | – | ✅ ported |  |
| `IPAddr#ipv4_mapped?` | `isIpv4Mapped()` | – | ✅ ported |  |
| `IPAddr#ipv4?` | `isIpv4()` | – | ✅ ported |  |
| `IPAddr#ipv6?` | `isIpv6()` | – | ✅ ported |  |
| `IPAddr#link_local?` | `isLinkLocal()` | – | ✅ ported |  |
| `IPAddr#loopback?` | `isLoopback()` | – | ✅ ported |  |
| `IPAddr#mask` | `mask()` | – | ✅ ported |  |
| `IPAddr#native` | `native()` | – | ✅ ported |  |
| `IPAddr#netmask` | `getNetmask()` | – | ✅ ported |  |
| `IPAddr#prefix` | `getPrefix()` | – | ✅ ported |  |
| `IPAddr#prefix=` | `setPrefix()` | – | ✅ ported |  |
| `IPAddr#private?` | `isPrivate()` | – | ✅ ported |  |
| `IPAddr#reverse` | `reverse()` | – | ✅ ported |  |
| `IPAddr#succ` | `succ()` | – | ✅ ported |  |
| `IPAddr#to_i` | `toI()` | – | ⚠️ ported (differs) | See `src/ruby-nice/ipaddr.js` |
| `IPAddr#to_json` | `toJson()` | – | ✅ ported |  |
| `IPAddr#to_range` | `toRange()` | – | ✅ ported |  |
| `IPAddr#to_s` | `toS()` | – | ✅ ported |  |
| `IPAddr#to_string` | `toString()` | – | ✅ ported |  |
| `IPAddr#wildcard_mask` | `getWildcardMask()` | – | ✅ ported |  |
| `IPAddr#zone_id` | `getZoneId()` | – | ✅ ported |  |
| `IPAddr#zone_id=` | `setZoneId()` | – | ✅ ported |  |
| `IPAddr#-` | – | – | 🚫 not portable | Ruby operator |
| `IPAddr#&` | – | – | 🚫 not portable | Ruby operator (use and()) |
| `IPAddr#+` | – | – | 🚫 not portable | Ruby operator |
| `IPAddr#<<` | – | – | 🚫 not portable | Ruby operator (use shiftLeft()) |
| `IPAddr#<=>` | – | – | 🚫 not portable | Ruby operator (use compare()) |
| `IPAddr#==` | – | – | 🚫 not portable | Ruby operator (use isEqual()) |
| `IPAddr#===` | – | – | 🚫 not portable | Ruby operator (use isInclude()) |
| `IPAddr#>>` | – | – | 🚫 not portable | Ruby operator (use shiftRight()) |
| `IPAddr#\|` | – | – | 🚫 not portable | Ruby operator (use or()) |
| `IPAddr#~` | – | – | 🚫 not portable | Ruby operator (use not()) |
| `IPAddr#eql?` | – | – | 🚫 not portable | Ruby Hash equality protocol |
| `IPAddr#hash` | – | – | 🚫 not portable | Ruby Hash key hashing |
| `IPAddr#inspect` | – | – | 🚫 not portable | Ruby debug representation |
