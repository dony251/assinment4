// class Solution {
// public:
//     string longestCommonPrefix(vector<string>& strs) {
//         if (strs.empty()) return "";

//         string prefix = strs[0];
        
//         for (int i = 1; i < strs.size(); ++i) {
//             // نقص prefix حتى يبقى بادئة للكلمة strs[i]
//             while (strs[i].find(prefix) != 0) { // يعني prefix مش بادئة للكلمة
//                 prefix = prefix.substr(0, prefix.length() - 1); // نقص آخر حرف
//                 if (prefix.empty()) return "";
//             }
//         }
//         return prefix;
//     }
// };
// الطريقتين عشان مش بيتحفز js

function longestCommonPrefix(strs) {
    if (strs.length === 0) return "";

    let prefix = strs[0];

    for (let i = 1; i < strs.length; i++) {
        while (!strs[i].startsWith(prefix)) {
            prefix = prefix.slice(0, -1); // نقص آخر حرف
            if (prefix === "") return "";
        }
    }

    return prefix;
}
