# Sites migration checklist

Source webpage `4198:224` (`/`), desktop frame `4198:225` (1280 × 16954). The export has one page, one breakpoint, no external destinations, and no CMS collections, records, or item routes. The generated variants, nested components, and node IDs remain in `src/sites/index.tsx`. The source does not supply a separate mobile composition; the desktop composition scales below 1280px.

| Source IDs | Implementation and verification status |
| --- | --- |
| `4198:226`, `4198:340`–`4198:343`, `4240:571`–`4240:582` | Generated navigation/footer and all six scroll links retained. |
| `4198:227`–`4198:229`, `I4198:229;2248:291` | Generated hero with original image layers, source font alias, entrance and parallax. |
| `4198:1039`, `4198:1053`, `4198:1097`, `4198:1114`, `4286:450`, `4210:148` | Eco approach sections, including hover variants and captions. |
| `4228:208`, `4228:222`, `4228:254`, `4228:304`, `4286:389`, `4228:396` | Domestic recycling sections and image hover variants. |
| `4240:271`, `4240:285`, `4240:317`, `4285:324`, `4240:384` | Art recycling sections and image hover variants. |
| `4198:1154` / `4188:100`, `4229:224` / `4224:360`, `4251:331` / `4239:423` | Three independent sketch / prototype / drawing galleries. |
| `4153:87`, `4309:391`, `4309:392`, `4311:622`, `4311:623`, `4311:625` | Archived `code/CodeLibraryId:02529731ad604c54ede616d9a146d769802333b2/193:143/Lightbox.tsx` adapted to a native dialog, using the five original high-resolution assignments and close-icon settings. |

The archive’s native desktop reference was inspected. Static rendering contains all 119 visible source text blocks and six section links; all five lightbox assignments resolve and all 98 exported assets match byte for byte. TypeScript and the production build pass. The local preview endpoint was unavailable during verification, and the archive does not provide an independent source browser URL. Browser fidelity, computed font family, and end-to-end interactions are unverified. Sites Smart Animate and spring timings are approximated with browser transitions rather than a Sites runtime. No publication or domain change was performed.
