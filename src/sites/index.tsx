import { useState } from "react";
import { useActiveBreakpoint } from "./breakpoint";
import { Anchor, Lightbox, SiteMotion, useHover } from "./interactions";
import "./styles.css";

const imgPhoto202604100127281 = `${import.meta.env.BASE_URL}assets/8e87ab72e7a0bff6d825ad2bab032e439739f5f8.png`;
const img866C275CGemini2 = `${import.meta.env.BASE_URL}assets/ebbf1e086ac8cf187dfafa6e5be4c14a4134c6d7.png`;
const imgFrame = `${import.meta.env.BASE_URL}assets/ff2f88cf61b6c743f730f92e3229b94ad1d5ac9a.png`;
const img866C275CGemini3 = `${import.meta.env.BASE_URL}assets/ebbc9a8254a95a98d8e67edcb49c9d433b5ded17.png`;
const img866C275CGemini1 = `${import.meta.env.BASE_URL}assets/f11ce1ae4346910b0fb263bcafc12718d90c5754.png`;
const img9Ffe7EfcImg1K = `${import.meta.env.BASE_URL}assets/a7f97c91c57ad95a8dc7ae8edf84588dc87edc7a.png`;
const imgRectangle9 = `${import.meta.env.BASE_URL}assets/9f24b03f3d1d309252ff9f6f128ac4a1386dc08c.png`;
const imgPhoto202604220156391 = `${import.meta.env.BASE_URL}assets/64e734a58f576566b1fba39fab3f991a765af29b.png`;
const imgFrame1 = `${import.meta.env.BASE_URL}assets/7c1aa823fecfeb221a08d50b01e150629fcdbca7.png`;
const img1 = `${import.meta.env.BASE_URL}assets/23f7ab67777ba7040e553b98ae18217b58da61ad.png`;
const imgFrame11 = `${import.meta.env.BASE_URL}assets/be07abb469b583aeb5b3c99b74eb0450f5bba5a3.png`;
const imgFrame12 = `${import.meta.env.BASE_URL}assets/a278f24b7362880026c165390f0a0bcb0ee20b0c.png`;
const imgFrame21 = `${import.meta.env.BASE_URL}assets/7ae59026c75eb4984c505fa20439a9431c17fad4.png`;
const imgFrame22 = `${import.meta.env.BASE_URL}assets/69bc5640c0e4f881ab3eae1a6f933038ca020ea5.png`;
const imgFrame2147236734 = `${import.meta.env.BASE_URL}assets/9a36d67b6f4f6e5cf528c50479f464d5d9690766.png`;
const imgFrame2147236735 = `${import.meta.env.BASE_URL}assets/57971f3123324331017583ea15b2632aebb00ad0.png`;
const imgImage57 = `${import.meta.env.BASE_URL}assets/7e557132fe3b4c6aad4e15a8c7d27c01b2512ce9.png`;
const imgImage58 = `${import.meta.env.BASE_URL}assets/5c64ce8e890ac3a6cbb7a23f762dbdf28c09e73e.png`;
const imgImage56 = `${import.meta.env.BASE_URL}assets/860dd176431489381b993803750026e2246d3c35.png`;
const imgImage59 = `${import.meta.env.BASE_URL}assets/2ef610cc841aee8954b827d1ac9878ed2a89731f.png`;
const imgImage32 = `${import.meta.env.BASE_URL}assets/d5719b8caad829590bb83812ae5e8590092e35fe.png`;
const imgImage30 = `${import.meta.env.BASE_URL}assets/a64134a8fd367d5e40ac9ec8478b97c2b0417974.png`;
const imgFrame2147236742 = `${import.meta.env.BASE_URL}assets/9094ffe49d6064e4cabf973e87e070c9a2c9a0ca.png`;
const imgFrame2147236741 = `${import.meta.env.BASE_URL}assets/1051b205ff3791292bb1b0ca44d23c7eefeaa4db.png`;
const img614228C3Gemini1 = `${import.meta.env.BASE_URL}assets/b6a43d32c1a118ead0a42e25cb0abe97a203225c.png`;
const img2 = `${import.meta.env.BASE_URL}assets/915ed60b42fc44a76026c8d1beeeaff1066a1e3f.png`;
const imgD8F20104Gemini2 = `${import.meta.env.BASE_URL}assets/83d00afafb8eb5846b204c9fd68a4673608fd3fd.png`;
const imgF798607CGemini2 = `${import.meta.env.BASE_URL}assets/79053e60d883c309a4d0f41a06c8d68ebc7aade1.png`;
const img3 = `${import.meta.env.BASE_URL}assets/577ba2f4b3d70e1bc6d687b3ef8754997554300c.png`;
const imgImage20 = `${import.meta.env.BASE_URL}assets/b86de7b9f42960d2efad9af6f64923912fec1cb3.png`;
const imgImage21 = `${import.meta.env.BASE_URL}assets/b1c0997f51dc0f864dcc8674657e1219616cd436.png`;
const imgImage23 = `${import.meta.env.BASE_URL}assets/dabaf7615394df388be9b5902b05c76e7f692d29.png`;
const imgImage24 = `${import.meta.env.BASE_URL}assets/adf2b3cd6abd7fdb01f1e8fe674358f4ab6e81fe.png`;
const imgImage22 = `${import.meta.env.BASE_URL}assets/3c535a085936db4d1ee5382d8b7c4c79b24cb823.png`;
const imgImage25 = `${import.meta.env.BASE_URL}assets/a6dad81b189968302c5098a647b99165c554c6c9.png`;
const imgImage26 = `${import.meta.env.BASE_URL}assets/63f774212db60bc76bb54732f132004ab13598b3.png`;
const imgImage27 = `${import.meta.env.BASE_URL}assets/eb7bd1a1dbcf08b63f225478a377f2055809b555.png`;
const imgImage19 = `${import.meta.env.BASE_URL}assets/218e22fdc4814d2a3185c99911b351e92d73d525.png`;
const imgImage28 = `${import.meta.env.BASE_URL}assets/b4e62d53142a5fc39753167d7a82d1ef972c3386.png`;
const imgImage18 = `${import.meta.env.BASE_URL}assets/cadd595e70446f87edff5eab3d91501a100f2a0c.png`;
const imgImage29 = `${import.meta.env.BASE_URL}assets/872281aae04ace6b19bc8340b4fb530d2365683d.png`;
const imgColor = `${import.meta.env.BASE_URL}assets/2346c20138606b0e18af6af360fcfcc18d8e3ffe.png`;
const imgBw = `${import.meta.env.BASE_URL}assets/a12dd3cf9223d3899164e7bb088422d409284947.png`;
const imgColor1 = `${import.meta.env.BASE_URL}assets/4b4cfae8dbca5b55993f56cb05d19bb5e92cfa93.png`;
const imgBw1 = `${import.meta.env.BASE_URL}assets/23eedb7324e9f9fc755cb4b856f86d62ee501004.png`;
const imgImage7 = `${import.meta.env.BASE_URL}assets/e370adf439175c01f95c62bf12735d6a2235fe13.png`;
const imgImage6 = `${import.meta.env.BASE_URL}assets/f4f1d5e9c5ccc1ba2bbd7d51534c6b35fb3d90f8.png`;
const imgImage8 = `${import.meta.env.BASE_URL}assets/4f7b36cd9ffb2a17a0de57ec90087ec585edb4fa.png`;
const imgPhoto202605041554132 = `${import.meta.env.BASE_URL}assets/fd2b956474ae8fb1d95ae55117ad7a0941eef99a.png`;
const imgImage11 = `${import.meta.env.BASE_URL}assets/557d3a602a0f18d1a96b7ba2eeea15a0b06336ee.png`;
const img54Ad044EImg1K1 = `${import.meta.env.BASE_URL}assets/01fb27863790c30ac0ef33511dc629337f6cd977.png`;
const img287Ef964GeminiFotorBgRemover20260505124241 = `${import.meta.env.BASE_URL}assets/896a4452c46072f26a24cccad72be7bd740422ee.png`;
const imgFe454CcfC3304Fd39E68Ccd8Da8Cd45A1 = `${import.meta.env.BASE_URL}assets/3c2835a5d93a819a14325ffe9b7036ecbda0262e.png`;
const imgE73A844B596040Bf92E6Cdbfd593969C1 = `${import.meta.env.BASE_URL}assets/cc78a637ec39122719e4e98a5d1f352e0878ffbf.png`;
const imgImage60 = `${import.meta.env.BASE_URL}assets/acb06bfc4ceb99146a9338f3a029fbf313bd1712.png`;
const imgColor2 = `${import.meta.env.BASE_URL}assets/0bb63634b7ffd015093873039915bef3f622fd14.png`;
const imgColor3 = `${import.meta.env.BASE_URL}assets/7c5f9473d749c8dc1f69ce8ac5bbeeb6512f6bc0.png`;
const imgColor4 = `${import.meta.env.BASE_URL}assets/eb6684d7b3ab38a78312f3727546a9318ec1e845.png`;
const imgColor5 = `${import.meta.env.BASE_URL}assets/c834aecdddc960a49018c095855c942acd7a0f67.png`;
const imgBw2 = `${import.meta.env.BASE_URL}assets/a0e5ec6a9c5bc88f8313355594c028d46ca100be.png`;
const imgOrig1 = `${import.meta.env.BASE_URL}assets/4197cb21d8eb7fac67abb71f01c4e273785e0cad.png`;
const imgImage = `${import.meta.env.BASE_URL}assets/837a7c4234adcc8e80adb7c64080f2f4690421d3.png`;
const imgImage1 = `${import.meta.env.BASE_URL}assets/6f20ce90c5187cf5612800fbb5f7be24ec3b60bd.png`;
const imgProperty1Default = `${import.meta.env.BASE_URL}assets/89c66c6c4854bdca316f0d544485eabb25f08ffa.png`;
const imgProperty1Variant2 = `${import.meta.env.BASE_URL}assets/22b4bc503f48e5e08dfed51afbfeb0ac7a9ca415.png`;
const imgProperty1Default1 = `${import.meta.env.BASE_URL}assets/2cfd454c210fb22d9ea396ab3894b0121f226d47.png`;
const imgProperty1Variant3 = `${import.meta.env.BASE_URL}assets/928b532687a3e0eba5de13866317f71ccf0a5be2.png`;
const imgProperty1Bw = `${import.meta.env.BASE_URL}assets/384b913f9036674ba386e001e787b4d47215edd3.png`;
const imgProperty1Variant4 = `${import.meta.env.BASE_URL}assets/e2e8c4eddce0605a3f884864c87a07d50fc6e64c.png`;
const img = `${import.meta.env.BASE_URL}assets/edd7ae66ab09cb2a693d6bfa171dc5986b37be94.png`;
const imgImageNoBgPreviewCarvePhotos1 = `${import.meta.env.BASE_URL}assets/e40dd7bdf96e0fd126036e0d28ed02b824bb951f.png`;
const imgImageNoBgPreviewCarvePhotos11 = `${import.meta.env.BASE_URL}assets/1c2abe53964316dbdfdce1cf24a7ccd0dca48985.png`;
const imgImageNoBgPreviewCarvePhotos21 = `${import.meta.env.BASE_URL}assets/2ff70e4a30c98f8139dd39ee56daeb60dbbd0c52.png`;
const imgAirbrushImageEnhancer1777905914220177790591422EditedFreeCarvePhotos1 = `${import.meta.env.BASE_URL}assets/7b1bf608eb723604a43ea6137ffd041b82582ae0.png`;
const imgImage2 = `${import.meta.env.BASE_URL}assets/b5da70ce55b4b8d9c818ffe97c6dc004d698c58b.png`;
const imgOrig2 = `${import.meta.env.BASE_URL}assets/33f20db3067577f002540a4fcc76735ce34d2a49.png`;
const imgOrig3 = `${import.meta.env.BASE_URL}assets/a01c50570845e65bb2b7c6ee27e663cb61f720d5.png`;
const imgOrig4 = `${import.meta.env.BASE_URL}assets/a2fd342d6c9bdfa4fa674f39055008b39adf3b39.png`;
const imgImage13 = `${import.meta.env.BASE_URL}assets/438e87095e19e5394f660cde7f28f917b32e51c6.png`;
const imgAirbrushImageEnhancer1777905914220177790591422EditedFreeCarvePhotos2 = `${import.meta.env.BASE_URL}assets/e3d59c8b48045d01e464880f36dd25fcde36146f.png`;
const imgImage3 = `${import.meta.env.BASE_URL}assets/fdacb0edf16709c6ca13bf254745fced1236bac0.png`;
const imgAirbrushImageEnhancer1777905914220177790591422EditedFreeCarvePhotos3 = `${import.meta.env.BASE_URL}assets/e5643560a0849604a37a004d4ecc2ec4a3fd8e70.png`;
const imgImage54 = `${import.meta.env.BASE_URL}assets/1dc983dc21ffa4f91f9a554f2b3aab62f6be7d9b.png`;
const imgImage55 = `${import.meta.env.BASE_URL}assets/2d8f7b31217c02fc8cac5135034deb53960d9e4b.png`;
const imgImage61 = `${import.meta.env.BASE_URL}assets/a754baaba3d82f10150a738388ce579c1928f62e.png`;
const imgImage62 = `${import.meta.env.BASE_URL}assets/3066d628cc7fe00bbcf9f88bf8309d555cef2c90.png`;
const imgImage53 = `${import.meta.env.BASE_URL}assets/32032682ae8ac98f7774304f450f3463df2831f4.png`;
const imgImage63 = `${import.meta.env.BASE_URL}assets/71c7c3542c5e3b6bb239949df203081db79e9fdb.png`;

type ComponentProps = {
  className?: string;
  property1?: "Default" | "Prototype" | "Schemes";
};

function Component({ className, property1: initial = "Default" }: ComponentProps) {
  const [property1, setProperty] = useState(initial);
  const isDefault = property1 === "Default";
  const isDefaultOrPrototype = ["Default", "Prototype"].includes(property1);
  const isPrototype = property1 === "Prototype";
  const isPrototypeOrSchemes = ["Prototype", "Schemes"].includes(property1);
  const isSchemes = property1 === "Schemes";
  return (
    <div className={className || "bg-white h-[822px] overflow-clip relative w-[1280px]"} data-node-id={isSchemes ? "4239:445" : isPrototype ? "4239:434" : "4239:424"}>
      <nav className={`absolute rounded-[30px] top-[64px] ${isSchemes ? "right-[253px] w-[744px]" : isPrototype ? "left-[283px] right-[253px]" : "left-[283px] w-[744px]"}`} data-name="Nav tabs" data-node-id={isSchemes ? "4239:446" : isPrototype ? "4239:435" : "4239:425"}>
        <div className="content-stretch flex gap-[30px] items-center justify-center overflow-clip px-[28px] py-[13px] relative rounded-[inherit] size-full">
          {isPrototypeOrSchemes && (
            <button type="button" aria-pressed={false} onClick={() => setProperty(isSchemes ? "Default" : "Default")} className="cursor-pointer relative rounded-[999px] shrink-0" data-name="Tab buttons" data-node-id={isSchemes ? "4239:447" : "4239:436"}>
              <div aria-hidden className="absolute border border-[#4a66ac] border-solid inset-0 pointer-events-none rounded-[999px]" />
              <div className="flex flex-row items-center justify-center size-full">
                <div className="content-stretch flex items-center justify-center px-[20px] py-[10px] relative size-full">
                  <p className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal leading-[1.4] relative shrink-0 text-[#183170] text-[18px] text-left tracking-[-0.09px] whitespace-nowrap" data-node-id={isSchemes ? "I4239:447;4183:97" : "I4239:436;4183:97"}>
                    Эскизы
                  </p>
                </div>
              </div>
            </button>
          )}
          {isDefaultOrPrototype && (
            <div role="button" tabIndex={0} aria-pressed="true" className="bg-[#4a66ac66] relative rounded-[999px] shrink-0" data-name="Tab buttons" data-node-id={isPrototype ? "4239:437" : "4239:426"}>
              <div className="flex flex-row items-center justify-center size-full">
                <div className="content-stretch flex items-center justify-center px-[20px] py-[10px] relative size-full">
                  <p className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal leading-[1.4] relative shrink-0 text-[#183170] text-[18px] tracking-[-0.09px] whitespace-nowrap" data-node-id={isPrototype ? "I4239:437;4183:177" : "I4239:426;4183:177"}>
                    {isPrototype ? "Прототип" : "Эскизы"}
                  </p>
                </div>
              </div>
            </div>
          )}
          {isPrototypeOrSchemes && (
            <button type="button" aria-pressed={false} onClick={() => setProperty(isSchemes ? "Prototype" : "Schemes")} className="cursor-pointer relative rounded-[999px] shrink-0" data-name="Tab buttons" data-node-id={isSchemes ? "4239:448" : "4239:438"}>
              <div aria-hidden className="absolute border border-[#4a66ac] border-solid inset-0 pointer-events-none rounded-[999px]" />
              <div className="flex flex-row items-center justify-center size-full">
                <div className="content-stretch flex items-center justify-center px-[20px] py-[10px] relative size-full">
                  <p className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal leading-[1.4] relative shrink-0 text-[#183170] text-[18px] text-left tracking-[-0.09px] whitespace-nowrap" data-node-id={isSchemes ? "I4239:448;4183:97" : "I4239:438;4183:97"}>
                    {isSchemes ? "Прототип" : isPrototype ? "Чертежи" : ""}
                  </p>
                </div>
              </div>
            </button>
          )}
          {isDefault && (
            <>
              <button type="button" aria-pressed={false} onClick={() => setProperty("Prototype")} className="cursor-pointer relative rounded-[999px] shrink-0" data-name="Tab buttons" data-node-id="4239:427">
                <div aria-hidden className="absolute border border-[#4a66ac] border-solid inset-0 pointer-events-none rounded-[999px]" />
                <div className="flex flex-row items-center justify-center size-full">
                  <div className="content-stretch flex items-center justify-center px-[20px] py-[10px] relative size-full">
                    <p className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal leading-[1.4] relative shrink-0 text-[#183170] text-[18px] text-left tracking-[-0.09px] whitespace-nowrap" data-node-id="I4239:427;4183:97">
                      Прототип
                    </p>
                  </div>
                </div>
              </button>
              <button type="button" aria-pressed={false} onClick={() => setProperty("Schemes")} className="cursor-pointer relative rounded-[999px] shrink-0" data-name="Tab buttons" data-node-id="4239:428">
                <div aria-hidden className="absolute border border-[#4a66ac] border-solid inset-0 pointer-events-none rounded-[999px]" />
                <div className="flex flex-row items-center justify-center size-full">
                  <div className="content-stretch flex items-center justify-center px-[20px] py-[10px] relative size-full">
                    <p className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal leading-[1.4] relative shrink-0 text-[#183170] text-[18px] text-left tracking-[-0.09px] whitespace-nowrap" data-node-id="I4239:428;4183:97">{`Чертежи `}</p>
                  </div>
                </div>
              </button>
            </>
          )}
          {isSchemes && (
            <div role="button" tabIndex={0} aria-pressed="true" className="bg-[#4a66ac66] relative rounded-[999px] shrink-0" data-name="Tab buttons" data-node-id="4239:449">
              <div className="flex flex-row items-center justify-center size-full">
                <div className="content-stretch flex items-center justify-center px-[20px] py-[10px] relative size-full">
                  <p className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal leading-[1.4] relative shrink-0 text-[#183170] text-[18px] tracking-[-0.09px] whitespace-nowrap" data-node-id="I4239:449;4183:177">
                    Чертежи
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
        <div aria-hidden className="absolute border-[#7198f8] border-b border-solid inset-0 pointer-events-none rounded-[30px]" />
      </nav>
      <section className="absolute bg-[#ffffff1a] block border-2 border-[#7198f861] border-solid bottom-[49px] h-[620px] left-[131px] overflow-clip rounded-[30px] shadow-[-1px_1px_250px_-20px_#0000000d] w-[1000px]" data-name="Hero container" data-node-id={isSchemes ? "4311:815" : isPrototype ? "4311:788" : "4311:715"}>
        <figure className="absolute block inset-[4px_118px] rounded-[30px]" data-name="Image" data-node-id={isSchemes ? "4311:816" : isPrototype ? "4311:789" : "4311:716"}>
          {isDefaultOrPrototype && (
            <div className={`absolute content-stretch flex ${isPrototype ? "bottom-[37px] items-center right-[-28px] rounded-[30px] top-[37px]" : "h-[485px] items-start justify-between left-[-22px] right-[-21px] top-[61px]"}`} data-node-id={isPrototype ? "4311:807" : "4311:746"}>
              {isDefault && (
                <>
                  <div className="h-[485px] relative rounded-[30px] shrink-0 w-[406px]" data-name="photo_2026-04-10_01-27-28 1" data-node-id="4311:747">
                    <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={imgPhoto202604100127281} />
                  </div>
                  <div className="h-[485px] relative shrink-0 w-[350px]" data-node-id="4311:748">
                    <div className="absolute content-stretch flex items-center justify-between left-0 rounded-[30px] top-0 w-[344px]" data-node-id="4311:749">
                      <div className="content-stretch flex items-center relative rounded-[30px] shrink-0" data-node-id="4311:750">
                        <div className="h-[233px] relative rounded-[30px] shrink-0 w-[169px]" data-name="866c275c_gemini 2" data-node-id="4311:751">
                          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={img866C275CGemini2} />
                        </div>
                      </div>
                      <div className="h-[233px] relative rounded-[30px] shrink-0 w-[169px]" data-name="Frame" data-node-id="4311:752">
                        <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[30px]">
                          <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgFrame} />
                        </div>
                      </div>
                    </div>
                    <div className="absolute content-stretch flex items-center justify-between left-0 top-[252px] w-[344px]" data-node-id="4311:753">
                      <div className="h-[233px] relative rounded-[30px] shrink-0 w-[169px]" data-name="866c275c_gemini 2" data-node-id="4311:754">
                        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={img866C275CGemini3} />
                      </div>
                      <div className="h-[233px] relative rounded-[30px] shrink-0 w-[169px]" data-name="866c275c_gemini 1" data-node-id="4311:755">
                        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={img866C275CGemini1} />
                      </div>
                    </div>
                  </div>
                </>
              )}
              {isPrototype && (
                <div className="h-[534px] relative rounded-[30px] shrink-0 w-[405px]" data-name="9ffe7efc_img_1K" data-node-id="4311:808">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={img9Ffe7EfcImg1K} />
                </div>
              )}
            </div>
          )}
          {isPrototype && (
            <>
              <div className="absolute bottom-[37px] content-stretch flex flex-col items-start right-[454px] rounded-[30px] w-[305px]" data-node-id="4311:809">
                <div className="h-[177px] relative shrink-0 w-[305px]" data-node-id="4311:810">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" height="177" src={imgRectangle9} width="305" />
                </div>
              </div>
              <div className="absolute content-stretch flex items-center right-[452px] rounded-[30px] top-[37px]" data-node-id="4311:811">
                <div className="h-[339px] relative rounded-[30px] shrink-0 w-[308px]" data-name="photo_2026-04-22_01-56-39 1" data-node-id="4311:812">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={imgPhoto202604220156391} />
                </div>
              </div>
            </>
          )}
          {isSchemes && (
            <>
              <div className="absolute h-[208px] right-0 top-[208px] w-[207px]" data-name="Frame" data-node-id="4311:838">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute h-[115.09%] left-[-7.25%] max-w-none top-[-9.96%] w-[111.08%]" src={imgFrame1} />
                </div>
              </div>
              <div className="absolute aspect-[643/690] bottom-[54px] left-[-12px] top-[34px]" data-name="РАЗМЕРЫж 1" data-node-id="4311:839">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute h-[244.51%] left-[-48.76%] max-w-none top-[-39.76%] w-[201.97%]" src={img1} />
                </div>
              </div>
            </>
          )}
        </figure>
      </section>
    </div>
  );
}

type RefProps = {
  className?: string;
  property1?: "Default" | "Variant2";
};

function Ref({ className, property1 = "Default" }: RefProps) {
  const hover = useHover();
  const isVariant2 = hover.active || property1 === "Variant2";
  return (
    <div {...hover.props} className={className || "h-[264px] relative w-[265px]"} data-node-id={isVariant2 ? "4250:451" : "4250:446"}>
      <div className={`absolute content-stretch flex items-center left-[2px] rounded-[30px] top-0 ${isVariant2 ? "" : "opacity-0"}`} data-name="COLOR" data-node-id={isVariant2 ? "4250:452" : "4250:447"}>
        <div className="relative rounded-[30px] shrink-0 size-[264px]" data-name="Frame1 1" data-node-id={isVariant2 ? "4250:469" : "4250:468"}>
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={imgFrame11} />
        </div>
      </div>
      <div className={`absolute content-stretch flex items-center left-[2px] rounded-[30px] top-0 ${isVariant2 ? "opacity-0" : ""}`} data-name="BW" data-node-id={isVariant2 ? "4250:454" : "4250:449"}>
        <div className="relative rounded-[30px] shrink-0 size-[264px]" data-name="Frame1 1" data-node-id={isVariant2 ? "4250:470" : "4250:467"}>
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={imgFrame12} />
        </div>
      </div>
    </div>
  );
}

type Ref1Props = {
  className?: string;
  property1?: "Default" | "Variant2";
};

function Ref1({ className, property1 = "Default" }: Ref1Props) {
  const hover = useHover();
  const isVariant2 = hover.active || property1 === "Variant2";
  return (
    <div {...hover.props} className={className || "h-[264px] relative w-[265px]"} data-node-id={isVariant2 ? "4250:425" : "4250:420"}>
      <div className={`absolute content-stretch flex items-center left-[2px] rounded-[30px] top-0 ${isVariant2 ? "" : "opacity-0"}`} data-name="COLOR" data-node-id={isVariant2 ? "4250:426" : "4250:421"}>
        <div className="relative rounded-[30px] shrink-0 size-[264px]" data-name="Frame2 1" data-node-id={isVariant2 ? "4250:444" : "4250:442"}>
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={imgFrame21} />
        </div>
      </div>
      <div className={`absolute content-stretch flex items-center left-[2px] rounded-[30px] top-0 ${isVariant2 ? "opacity-0" : ""}`} data-name="BW" data-node-id={isVariant2 ? "4250:428" : "4250:423"}>
        <div className="relative rounded-[30px] shrink-0 size-[264px]" data-name="Frame2 1" data-node-id={isVariant2 ? "4250:443" : "4250:441"}>
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={imgFrame22} />
        </div>
      </div>
    </div>
  );
}

type Ref2Props = {
  className?: string;
  property1?: "Default" | "Variant2";
};

function Ref2({ className, property1 = "Default" }: Ref2Props) {
  const hover = useHover();
  const isVariant2 = hover.active || property1 === "Variant2";
  return (
    <div {...hover.props} className={className || "h-[264px] relative w-[265px]"} data-node-id={isVariant2 ? "4250:390" : "4250:385"}>
      <div className={`absolute content-stretch flex items-center left-[2px] rounded-[30px] top-0 ${isVariant2 ? "" : "opacity-0"}`} data-name="COLOR" data-node-id={isVariant2 ? "4250:391" : "4250:386"}>
        <div className="relative rounded-[30px] shrink-0 size-[264px]" data-node-id={isVariant2 ? "4250:417" : "4250:416"}>
          <img alt="" className="absolute inset-0 max-w-none object-bottom pointer-events-none rounded-[30px] size-full" src={imgFrame2147236734} />
        </div>
      </div>
      <div className={`absolute content-stretch flex items-center left-[2px] rounded-[30px] top-0 ${isVariant2 ? "opacity-0" : ""}`} data-name="BW" data-node-id={isVariant2 ? "4250:393" : "4250:388"}>
        <div className="relative rounded-[30px] shrink-0 size-[264px]" data-node-id={isVariant2 ? "4250:418" : "4250:415"}>
          <img alt="" className="absolute inset-0 max-w-none object-bottom pointer-events-none rounded-[30px] size-full" src={imgFrame2147236735} />
        </div>
      </div>
    </div>
  );
}

type Ref3Props = {
  className?: string;
  property1?: "Default" | "Variant2";
};

function Ref3({ className, property1 = "Default" }: Ref3Props) {
  const hover = useHover();
  const isVariant2 = hover.active || property1 === "Variant2";
  return (
    <div {...hover.props} className={className || "h-[264px] relative w-[265px]"} data-node-id={isVariant2 ? "4250:362" : "4250:357"}>
      <div className={`absolute content-stretch flex items-center left-[2px] rounded-[30px] top-0 ${isVariant2 ? "" : "opacity-0"}`} data-name="COLOR" data-node-id={isVariant2 ? "4250:363" : "4250:358"}>
        <div className="h-[262px] relative rounded-[30px] shrink-0 w-[261px]" data-name="image 57" data-node-id={isVariant2 ? "4250:383" : "4250:381"}>
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={imgImage57} />
        </div>
      </div>
      <div className={`absolute content-stretch flex items-center left-[2px] rounded-[30px] top-0 ${isVariant2 ? "opacity-0" : ""}`} data-name="BW" data-node-id={isVariant2 ? "4250:365" : "4250:360"}>
        <div className="h-[262px] relative rounded-[30px] shrink-0 w-[261px]" data-name="image 57" data-node-id={isVariant2 ? "4250:382" : "4250:343"}>
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={imgImage58} />
        </div>
      </div>
    </div>
  );
}

type Ref4Props = {
  className?: string;
  property1?: "Default" | "Variant2";
};

function Ref4({ className, property1 = "Default" }: Ref4Props) {
  const hover = useHover();
  const isVariant2 = hover.active || property1 === "Variant2";
  return (
    <div {...hover.props} className={className || "h-[264px] relative w-[265px]"} data-node-id={isVariant2 ? "4240:737" : "4240:732"}>
      <div className={`absolute content-stretch flex items-center left-[2px] rounded-[30px] top-0 ${isVariant2 ? "" : "opacity-0"}`} data-name="COLOR" data-node-id={isVariant2 ? "4240:738" : "4240:733"}>
        <div className="relative rounded-[30px] shrink-0 size-[264px]" data-name="image 56" data-node-id={isVariant2 ? "4240:754" : "4240:753"}>
          <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[30px]">
            <img alt="" className="absolute h-[150%] left-[-0.09%] max-w-none top-[-1.3%] w-full" src={imgImage56} />
          </div>
        </div>
      </div>
      <div className={`absolute content-stretch flex items-center left-[2px] rounded-[30px] top-0 ${isVariant2 ? "opacity-0" : ""}`} data-name="BW" data-node-id={isVariant2 ? "4240:740" : "4240:735"}>
        <div className="relative rounded-[30px] shrink-0 size-[264px]" data-name="image 56" data-node-id={isVariant2 ? "4240:755" : "4240:646"}>
          <img alt="" className="absolute inset-0 max-w-none object-bottom pointer-events-none rounded-[30px] size-full" src={imgImage59} />
        </div>
      </div>
    </div>
  );
}

type Component1Props = {
  className?: string;
  property1?: "Default" | "Prototype" | "Schemes";
};

function Component1({ className, property1: initial = "Default" }: Component1Props) {
  const [property1, setProperty] = useState(initial);
  const isDefault = property1 === "Default";
  const isDefaultOrPrototype = ["Default", "Prototype"].includes(property1);
  const isPrototype = property1 === "Prototype";
  const isPrototypeOrSchemes = ["Prototype", "Schemes"].includes(property1);
  const isSchemes = property1 === "Schemes";
  return (
    <div className={className || "bg-white h-[822px] overflow-clip relative w-[1280px]"} data-node-id={isSchemes ? "4224:382" : isPrototype ? "4224:371" : "4224:361"}>
      <nav className="absolute left-[243px] rounded-[30px] top-[64px] w-[744px]" data-name="Nav tabs" data-node-id={isSchemes ? "4224:383" : isPrototype ? "4224:372" : "4224:362"}>
        <div className="content-stretch flex gap-[30px] items-center justify-center overflow-clip px-[28px] py-[13px] relative rounded-[inherit] size-full">
          {isPrototypeOrSchemes && (
            <button type="button" aria-pressed={false} onClick={() => setProperty(isSchemes ? "Default" : "Default")} className="cursor-pointer relative rounded-[999px] shrink-0" data-name="Tab buttons" data-node-id={isSchemes ? "4224:384" : "4224:373"}>
              <div aria-hidden className="absolute border border-[#4a66ac] border-solid inset-0 pointer-events-none rounded-[999px]" />
              <div className="flex flex-row items-center justify-center size-full">
                <div className="content-stretch flex items-center justify-center px-[20px] py-[10px] relative size-full">
                  <p className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal leading-[1.4] relative shrink-0 text-[#183170] text-[18px] text-left tracking-[-0.09px] whitespace-nowrap" data-node-id={isSchemes ? "I4224:384;4183:97" : "I4224:373;4183:97"}>
                    Этапы создания
                  </p>
                </div>
              </div>
            </button>
          )}
          {isDefaultOrPrototype && (
            <div role="button" tabIndex={0} aria-pressed="true" className="bg-[#4a66ac66] relative rounded-[999px] shrink-0" data-name="Tab buttons" data-node-id={isPrototype ? "4224:374" : "4224:363"}>
              <div className="flex flex-row items-center justify-center size-full">
                <div className="content-stretch flex items-center justify-center px-[20px] py-[10px] relative size-full">
                  <p className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal leading-[1.4] relative shrink-0 text-[#183170] text-[18px] tracking-[-0.09px] whitespace-nowrap" data-node-id={isPrototype ? "I4224:374;4183:177" : "I4224:363;4183:177"}>
                    {isPrototype ? "Прототип" : "Этапы создания"}
                  </p>
                </div>
              </div>
            </div>
          )}
          {isPrototypeOrSchemes && (
            <button type="button" aria-pressed={false} onClick={() => setProperty(isSchemes ? "Prototype" : "Schemes")} className="cursor-pointer relative rounded-[999px] shrink-0" data-name="Tab buttons" data-node-id={isSchemes ? "4224:385" : "4224:375"}>
              <div aria-hidden className="absolute border border-[#4a66ac] border-solid inset-0 pointer-events-none rounded-[999px]" />
              <div className="flex flex-row items-center justify-center size-full">
                <div className="content-stretch flex items-center justify-center px-[20px] py-[10px] relative size-full">
                  <p className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal leading-[1.4] relative shrink-0 text-[#183170] text-[18px] text-left tracking-[-0.09px] whitespace-nowrap" data-node-id={isSchemes ? "I4224:385;4183:97" : "I4224:375;4183:97"}>
                    {isSchemes ? "Прототип" : isPrototype ? "Чертежи" : ""}
                  </p>
                </div>
              </div>
            </button>
          )}
          {isDefault && (
            <>
              <button type="button" aria-pressed={false} onClick={() => setProperty("Prototype")} className="cursor-pointer relative rounded-[999px] shrink-0" data-name="Tab buttons" data-node-id="4224:364">
                <div aria-hidden className="absolute border border-[#4a66ac] border-solid inset-0 pointer-events-none rounded-[999px]" />
                <div className="flex flex-row items-center justify-center size-full">
                  <div className="content-stretch flex items-center justify-center px-[20px] py-[10px] relative size-full">
                    <p className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal leading-[1.4] relative shrink-0 text-[#183170] text-[18px] text-left tracking-[-0.09px] whitespace-nowrap" data-node-id="I4224:364;4183:97">
                      Прототип
                    </p>
                  </div>
                </div>
              </button>
              <button type="button" aria-pressed={false} onClick={() => setProperty("Schemes")} className="cursor-pointer relative rounded-[999px] shrink-0" data-name="Tab buttons" data-node-id="4224:365">
                <div aria-hidden className="absolute border border-[#4a66ac] border-solid inset-0 pointer-events-none rounded-[999px]" />
                <div className="flex flex-row items-center justify-center size-full">
                  <div className="content-stretch flex items-center justify-center px-[20px] py-[10px] relative size-full">
                    <p className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal leading-[1.4] relative shrink-0 text-[#183170] text-[18px] text-left tracking-[-0.09px] whitespace-nowrap" data-node-id="I4224:365;4183:97">{`Чертежи `}</p>
                  </div>
                </div>
              </button>
            </>
          )}
          {isSchemes && (
            <div role="button" tabIndex={0} aria-pressed="true" className="bg-[#4a66ac66] relative rounded-[999px] shrink-0" data-name="Tab buttons" data-node-id="4224:386">
              <div className="flex flex-row items-center justify-center size-full">
                <div className="content-stretch flex items-center justify-center px-[20px] py-[10px] relative size-full">
                  <p className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal leading-[1.4] relative shrink-0 text-[#183170] text-[18px] tracking-[-0.09px] whitespace-nowrap" data-node-id="I4224:386;4183:177">
                    Чертежи
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
        <div aria-hidden className="absolute border-[#7198f8] border-b border-solid inset-0 pointer-events-none rounded-[30px]" />
      </nav>
      <section className={`absolute bg-[#ffffff1a] block border-2 border-[#7198f861] border-solid bottom-[49px] h-[620px] overflow-clip rounded-[30px] shadow-[-1px_1px_250px_-20px_#0000000d] ${isPrototypeOrSchemes ? "left-[131px] w-[1000px]" : "left-[140px] right-[140px]"}`} data-name="Hero container" data-node-id={isSchemes ? "4311:634" : isPrototype ? "4311:602" : "4310:481"}>
        <figure className={`absolute block rounded-[30px] ${isPrototypeOrSchemes ? "inset-[4px_118px]" : "inset-[4px_22px_4px_27px]"}`} data-name="Image" data-node-id={isSchemes ? "4311:635" : isPrototype ? "4311:603" : "4310:482"}>
          {isDefaultOrPrototype && (
            <div className={`absolute ${isPrototype ? "bottom-[14px] content-stretch flex gap-[19px] items-center left-0" : "bottom-[21px] contents right-[-6.92px]"}`} data-node-id={isPrototype ? "4311:621" : "4311:556"}>
              {isDefault && (
                <>
                  <div className="absolute bottom-[21px] h-[302px] right-[-6.92px] rounded-[30px] w-[227.925px]" data-name="image 32" data-node-id="4311:527">
                    <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={imgImage32} />
                  </div>
                  <p className="[word-break:break-word] absolute bottom-[60px] font-['Montserrat:Bold',sans-serif] font-bold h-[28px] leading-[1.4] left-[741px] text-[#6f6f6f] text-[18px] tracking-[-0.09px] translate-y-full w-[34px]" data-node-id="4311:532">
                    05
                  </p>
                </>
              )}
              {isPrototype && (
                <>
                  <Lightbox src="/assets/b6a43d32c1a118ead0a42e25cb0abe97a203225c.png" width={928} height={1152} closeIcon={true} label="Увеличить изображение" className="h-[179px] relative rounded-[30px] shrink-0 w-[146px]" data-name="614228c3_gemini 1" data-node-id="4311:622">
                    <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={img614228C3Gemini1} />
                  </Lightbox>
                  <Lightbox src="/assets/915ed60b42fc44a76026c8d1beeeaff1066a1e3f.png" width={928} height={1152} closeIcon={true} label="Увеличить изображение" className="h-[179px] relative rounded-[30px] shrink-0 w-[146px]" data-name="вид_спереди 1" data-node-id="4311:623">
                    <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={img2} />
                  </Lightbox>
                </>
              )}
            </div>
          )}
          {isDefault && (
            <>
              <div className="absolute contents left-[-8px] top-[15px]" data-node-id="4311:543">
                <div className="absolute h-[324px] left-[-8px] rounded-[30px] top-[15px] w-[237px]" data-name="image 30" data-node-id="4311:524">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={imgImage30} />
                </div>
                <p className="[word-break:break-word] absolute font-['Montserrat:Bold',sans-serif] font-bold h-[25.962px] leading-[1.4] left-[8.79px] text-[#6f6f6f] text-[18px] top-[144.81px] tracking-[-0.09px] w-[19.75px]" data-node-id="4311:528">
                  01
                </p>
                <p className="[word-break:break-word] absolute font-['Montserrat:Bold',sans-serif] font-bold h-[25.962px] leading-[1.4] left-[6.81px] text-[#6f6f6f] text-[18px] top-[294.35px] tracking-[-0.09px] w-[22.712px]" data-node-id="4311:529">
                  02
                </p>
              </div>
              <div className="absolute contents left-[479px] top-[177px]" data-node-id="4311:548">
                <div className="absolute h-[308px] left-[479px] rounded-[30px] top-[177px] w-[216.956px]" data-node-id="4311:864">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={imgFrame2147236742} />
                </div>
                <p className="[word-break:break-word] absolute font-['Montserrat:Bold',sans-serif] font-bold h-[24.214px] leading-[1.4] left-[501.28px] text-[#6f6f6f] text-[18px] top-[446.26px] tracking-[-0.09px] w-[33.899px]" data-node-id="4311:530">
                  04
                </p>
              </div>
              <div className="absolute contents left-[237px] top-[88px]" data-node-id="4311:552">
                <div className="absolute h-[312px] left-[237px] rounded-[30px] top-[88px] w-[234px]" data-node-id="4311:860">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={imgFrame2147236741} />
                </div>
                <p className="[word-break:break-word] absolute bottom-[245.36px] font-['Montserrat:Bold',sans-serif] font-bold h-[29.481px] leading-[1.4] left-[254px] text-[#6f6f6f] text-[18px] tracking-[-0.09px] translate-y-full w-[26.042px]" data-node-id="4311:531">
                  03
                </p>
              </div>
            </>
          )}
          {isPrototype && (
            <>
              <div className="absolute bottom-[15px] right-[-18px] rounded-[30px] top-[14px] w-[389px]" data-name="d8f20104_gemini 2" data-node-id="4311:624">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={imgD8F20104Gemini2} />
              </div>
              <Lightbox src="/assets/3b44c95dac0ef275d8af4834443a062b510e292b.png" width={928} height={1152} closeIcon={true} label="Увеличить изображение" className="absolute h-[390px] left-0 rounded-[30px] top-[15px] w-[314px]" data-name="f798607c_gemini 2" data-node-id="4311:625">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={imgF798607CGemini2} />
              </Lightbox>
            </>
          )}
          {isSchemes && (
            <div className="-translate-y-1/2 absolute aspect-[795/542] left-[38px] right-[37px] top-[calc(50%+0.5px)]" data-name="Чертеж_размерыменьше 1" data-node-id="4277:248">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img alt="" className="absolute h-[324.91%] left-[-37.23%] max-w-none top-[-105.9%] w-[156.86%]" src={img3} />
              </div>
            </div>
          )}
        </figure>
      </section>
    </div>
  );
}

type Ref5Props = {
  className?: string;
  property1?: "Default" | "Variant2";
};

function Ref5({ className, property1 = "Default" }: Ref5Props) {
  const hover = useHover();
  const isVariant2 = hover.active || property1 === "Variant2";
  return (
    <div {...hover.props} className={className || "h-[264px] relative w-[265px]"} data-node-id={isVariant2 ? "4224:311" : "4224:306"}>
      <div className={`absolute content-stretch flex items-center left-[2px] rounded-[30px] top-0 ${isVariant2 ? "" : "opacity-0"}`} data-name="COLOR" data-node-id={isVariant2 ? "4224:312" : "4224:307"}>
        <div className="relative rounded-[30px] shrink-0 size-[264px]" data-name="image 20" data-node-id={isVariant2 ? "4224:328" : "4224:327"}>
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={imgImage20} />
        </div>
      </div>
      <div className={`absolute content-stretch flex items-center left-[2px] rounded-[30px] top-0 ${isVariant2 ? "opacity-0" : ""}`} data-name="BW" data-node-id={isVariant2 ? "4224:314" : "4224:309"}>
        <div className="relative rounded-[30px] shrink-0 size-[264px]" data-name="image 20" data-node-id={isVariant2 ? "4224:329" : "4224:225"}>
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={imgImage21} />
        </div>
      </div>
    </div>
  );
}

type Ref6Props = {
  className?: string;
  property1?: "Default" | "Variant2";
};

function Ref6({ className, property1 = "Default" }: Ref6Props) {
  const hover = useHover();
  const isVariant2 = hover.active || property1 === "Variant2";
  return (
    <div {...hover.props} className={className || "h-[264px] relative w-[265px]"} data-node-id={isVariant2 ? "4224:285" : "4224:280"}>
      <div className={`absolute content-stretch flex items-center left-[2px] rounded-[30px] top-0 ${isVariant2 ? "" : "opacity-0"}`} data-name="COLOR" data-node-id={isVariant2 ? "4224:286" : "4224:281"}>
        <div className="relative rounded-[30px] shrink-0 size-[264px]" data-name="image 23" data-node-id={isVariant2 ? "4224:303" : "4224:301"}>
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={imgImage23} />
        </div>
      </div>
      <div className={`absolute content-stretch flex items-center left-[2px] rounded-[30px] top-0 ${isVariant2 ? "opacity-0" : ""}`} data-name="BW" data-node-id={isVariant2 ? "4224:288" : "4224:283"}>
        <div className="relative rounded-[30px] shrink-0 size-[264px]" data-name="image 23" data-node-id={isVariant2 ? "4224:304" : "4224:226"}>
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={imgImage24} />
        </div>
      </div>
    </div>
  );
}

type Ref7Props = {
  className?: string;
  property1?: "Default" | "Variant2";
};

function Ref7({ className, property1 = "Default" }: Ref7Props) {
  const hover = useHover();
  const isVariant2 = hover.active || property1 === "Variant2";
  return (
    <div {...hover.props} className={className || "h-[264px] relative w-[265px]"} data-node-id={isVariant2 ? "4224:260" : "4224:255"}>
      <div className={`absolute content-stretch flex items-center left-[2px] rounded-[30px] top-0 ${isVariant2 ? "" : "opacity-0"}`} data-name="COLOR" data-node-id={isVariant2 ? "4224:261" : "4224:256"}>
        <div className="relative rounded-[30px] shrink-0 size-[264px]" data-name="image 21" data-node-id={isVariant2 ? "4224:278" : "4224:276"}>
          <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[30px]">
            <img alt="" className="absolute h-[132.94%] left-0 max-w-none top-[-9.82%] w-full" src={imgImage22} />
          </div>
        </div>
      </div>
      <div className={`absolute content-stretch flex items-center left-[2px] rounded-[30px] top-0 ${isVariant2 ? "opacity-0" : ""}`} data-name="BW" data-node-id={isVariant2 ? "4224:263" : "4224:258"}>
        <div className="relative rounded-[30px] shrink-0 size-[264px]" data-name="image 21" data-node-id={isVariant2 ? "4224:277" : "4224:224"}>
          <img alt="" className="absolute inset-0 max-w-none object-bottom pointer-events-none rounded-[30px] size-full" src={imgImage25} />
        </div>
      </div>
    </div>
  );
}

type Ref8Props = {
  className?: string;
  property1?: "Default" | "Variant2";
};

function Ref8({ className, property1 = "Default" }: Ref8Props) {
  const hover = useHover();
  const isVariant2 = hover.active || property1 === "Variant2";
  return (
    <div {...hover.props} className={className || "h-[264px] relative w-[265px]"} data-node-id={isVariant2 ? "4224:235" : "4224:230"}>
      <div className={`absolute content-stretch flex items-center left-[2px] rounded-[30px] top-0 ${isVariant2 ? "" : "opacity-0"}`} data-name="COLOR" data-node-id={isVariant2 ? "4224:236" : "4224:231"}>
        <div className="relative rounded-[30px] shrink-0 size-[264px]" data-name="image 24" data-node-id={isVariant2 ? "4224:253" : "4224:251"}>
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={imgImage26} />
        </div>
      </div>
      <div className={`absolute content-stretch flex items-center left-[2px] rounded-[30px] top-0 ${isVariant2 ? "opacity-0" : ""}`} data-name="BW" data-node-id={isVariant2 ? "4224:238" : "4224:233"}>
        <div className="relative rounded-[30px] shrink-0 size-[264px]" data-name="image 24" data-node-id={isVariant2 ? "4224:252" : "4224:227"}>
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={imgImage27} />
        </div>
      </div>
    </div>
  );
}

type Ref9Props = {
  className?: string;
  property1?: "Default" | "Variant2";
};

function Ref9({ className, property1 = "Default" }: Ref9Props) {
  const hover = useHover();
  const isVariant2 = hover.active || property1 === "Variant2";
  return (
    <div {...hover.props} className={className || "h-[264px] relative w-[265px]"} data-node-id={isVariant2 ? "4222:442" : "4222:437"}>
      <div className={`absolute content-stretch flex items-center left-[2px] rounded-[30px] top-0 ${isVariant2 ? "" : "opacity-0"}`} data-name="COLOR" data-node-id={isVariant2 ? "4222:443" : "4222:438"}>
        <div className={`relative rounded-[30px] shrink-0 size-[264px] ${isVariant2 ? "" : "opacity-0"}`} data-name="image 19" data-node-id={isVariant2 ? "4222:460" : "4222:458"}>
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={imgImage19} />
        </div>
      </div>
      <div className={`absolute content-stretch flex items-center left-[2px] rounded-[30px] top-0 ${isVariant2 ? "opacity-0" : ""}`} data-name="BW" data-node-id={isVariant2 ? "4222:445" : "4222:440"}>
        <div className={`relative rounded-[30px] shrink-0 size-[264px] ${isVariant2 ? "opacity-0" : ""}`} data-name="image 19" data-node-id={isVariant2 ? "4222:459" : "4214:425"}>
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={imgImage28} />
        </div>
      </div>
    </div>
  );
}

type Ref10Props = {
  className?: string;
  property1?: "Default" | "Variant2";
};

function Ref10({ className, property1 = "Default" }: Ref10Props) {
  const hover = useHover();
  const isVariant2 = hover.active || property1 === "Variant2";
  return (
    <div {...hover.props} className={className || "h-[264px] relative w-[265px]"} data-node-id={isVariant2 ? "4222:416" : "4222:411"}>
      <div className={`absolute content-stretch flex items-center left-[2px] rounded-[30px] top-0 ${isVariant2 ? "" : "opacity-0"}`} data-name="COLOR" data-node-id={isVariant2 ? "4222:417" : "4222:412"}>
        <div className={`h-[264px] relative rounded-[30px] shrink-0 w-[266px] ${isVariant2 ? "" : "opacity-0"}`} data-name="image 18" data-node-id={isVariant2 ? "4222:435" : "4222:432"}>
          <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[30px]">
            <img alt="" className="absolute h-full left-[-0.01%] max-w-none top-0 w-[125.73%]" src={imgImage18} />
          </div>
        </div>
      </div>
      <div className={`absolute content-stretch flex items-center left-[2px] rounded-[30px] top-0 ${isVariant2 ? "opacity-0" : ""}`} data-name="BW" data-node-id={isVariant2 ? "4222:419" : "4222:414"}>
        <div className={`h-[264px] relative rounded-[30px] shrink-0 w-[266px] ${isVariant2 ? "opacity-0" : ""}`} data-name="image 18" data-node-id={isVariant2 ? "4222:434" : "4214:426"}>
          <img alt="" className="absolute inset-0 max-w-none object-bottom pointer-events-none rounded-[30px] size-full" src={imgImage29} />
        </div>
      </div>
    </div>
  );
}

type Ref11Props = {
  className?: string;
  property1?: "Default" | "Variant2";
};

function Ref11({ className, property1 = "Default" }: Ref11Props) {
  const hover = useHover();
  const isVariant2 = hover.active || property1 === "Variant2";
  return (
    <div {...hover.props} className={className || "h-[264px] relative w-[265px]"} data-node-id={isVariant2 ? "4222:391" : "4222:386"}>
      <div className={`absolute content-stretch flex items-center left-[2px] rounded-[30px] top-0 ${isVariant2 ? "" : "opacity-0"}`} data-name="COLOR" data-node-id={isVariant2 ? "4222:392" : "4222:387"}>
        <div className="relative rounded-[30px] shrink-0 size-[264px]" data-name="COLOR" data-node-id={isVariant2 ? "4222:409" : "4222:407"}>
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={imgColor} />
        </div>
      </div>
      <div className={`absolute content-stretch flex items-center left-[2px] rounded-[30px] top-0 ${isVariant2 ? "opacity-0" : ""}`} data-name="BW" data-node-id={isVariant2 ? "4222:394" : "4222:389"}>
        <div className={`relative rounded-[30px] shrink-0 size-[264px] ${isVariant2 ? "opacity-0" : ""}`} data-name="BW" data-node-id={isVariant2 ? "4222:408" : "4214:424"}>
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={imgBw} />
        </div>
      </div>
    </div>
  );
}

type Ref12Props = {
  className?: string;
  property1?: "Default" | "Variant2";
};

function Ref12({ className, property1 = "Default" }: Ref12Props) {
  const hover = useHover();
  const isVariant2 = hover.active || property1 === "Variant2";
  return (
    <div {...hover.props} className={className || "h-[264px] relative w-[265px]"} data-node-id={isVariant2 ? "4222:378" : "4222:376"}>
      <div className={`absolute content-stretch flex items-center left-[2px] rounded-[30px] top-0 ${isVariant2 ? "" : "opacity-0"}`} data-name="COLOR" data-node-id={isVariant2 ? "4222:379" : "4222:372"}>
        <div className="relative rounded-[30px] shrink-0 size-[264px]" data-name="COLOR" data-node-id={isVariant2 ? "4222:380" : "4222:373"}>
          <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[30px]">
            <img alt="" className="absolute h-[122.8%] left-[-83.33%] max-w-none top-[-22.79%] w-[183.33%]" src={imgColor1} />
          </div>
        </div>
      </div>
      <div className={`absolute content-stretch flex items-center left-[2px] rounded-[30px] top-0 ${isVariant2 ? "opacity-0" : ""}`} data-name="BW" data-node-id={isVariant2 ? "4222:381" : "4222:370"}>
        <div className="relative rounded-[30px] shrink-0 size-[264px]" data-name="BW" data-node-id={isVariant2 ? "4222:382" : "4214:423"}>
          <img alt="" className="absolute inset-0 max-w-none object-bottom pointer-events-none rounded-[30px] size-full" src={imgBw1} />
        </div>
      </div>
    </div>
  );
}

type Component2Props = {
  className?: string;
  property1?: "Default" | "Prototype" | "Schemes";
};

function Component2({ className, property1: initial = "Default" }: Component2Props) {
  const [property1, setProperty] = useState(initial);
  const isDefault = property1 === "Default";
  const isPrototype = property1 === "Prototype";
  const isPrototypeOrSchemes = ["Prototype", "Schemes"].includes(property1);
  const isSchemes = property1 === "Schemes";
  return (
    <div className={className || "bg-white h-[822px] overflow-clip relative w-[1280px]"} data-node-id={isSchemes ? "4196:107" : isPrototype ? "4192:106" : "4188:99"}>
      <nav className={`absolute rounded-[30px] top-[64px] ${isSchemes ? "right-[253px] w-[744px]" : isPrototype ? "left-[283px] right-[253px]" : "-translate-x-1/2 left-[calc(50%+15px)] w-[744px]"}`} data-name="Nav tabs" data-node-id={isSchemes ? "4196:108" : isPrototype ? "4192:107" : "4181:96"}>
        <div className="content-stretch flex gap-[30px] items-center justify-center overflow-clip px-[28px] py-[13px] relative rounded-[inherit] size-full">
          {isPrototypeOrSchemes && (
            <button type="button" aria-pressed={false} onClick={() => setProperty(isSchemes ? "Default" : "Default")} className="cursor-pointer relative rounded-[999px] shrink-0" data-name="Tab buttons" data-node-id={isSchemes ? "4196:109" : "4192:108"}>
              <div aria-hidden className="absolute border border-[#4a66ac] border-solid inset-0 pointer-events-none rounded-[999px]" />
              <div className="flex flex-row items-center justify-center size-full">
                <div className="content-stretch flex items-center justify-center px-[20px] py-[10px] relative size-full">
                  <p className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal leading-[1.4] relative shrink-0 text-[#183170] text-[18px] text-left tracking-[-0.09px] whitespace-nowrap" data-node-id={isSchemes ? "I4196:109;4183:97" : "I4192:108;4183:97"}>
                    Эскизы
                  </p>
                </div>
              </div>
            </button>
          )}
          {["Default", "Prototype"].includes(property1) && (
            <div role="button" tabIndex={0} aria-pressed="true" className="bg-[#4a66ac66] relative rounded-[999px] shrink-0" data-name="Tab buttons" data-node-id={isPrototype ? "4192:109" : "4183:223"}>
              <div className="flex flex-row items-center justify-center size-full">
                <div className="content-stretch flex items-center justify-center px-[20px] py-[10px] relative size-full">
                  <p className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal leading-[1.4] relative shrink-0 text-[#183170] text-[18px] tracking-[-0.09px] whitespace-nowrap" data-node-id={isPrototype ? "I4192:109;4183:177" : "I4183:223;4183:177"}>
                    {isPrototype ? "Прототип" : "Эскизы"}
                  </p>
                </div>
              </div>
            </div>
          )}
          {isPrototypeOrSchemes && (
            <button type="button" aria-pressed={false} onClick={() => setProperty(isSchemes ? "Prototype" : "Schemes")} className="cursor-pointer relative rounded-[999px] shrink-0" data-name="Tab buttons" data-node-id={isSchemes ? "4196:110" : "4192:110"}>
              <div aria-hidden className="absolute border border-[#4a66ac] border-solid inset-0 pointer-events-none rounded-[999px]" />
              <div className="flex flex-row items-center justify-center size-full">
                <div className="content-stretch flex items-center justify-center px-[20px] py-[10px] relative size-full">
                  <p className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal leading-[1.4] relative shrink-0 text-[#183170] text-[18px] text-left tracking-[-0.09px] whitespace-nowrap" data-node-id={isSchemes ? "I4196:110;4183:97" : "I4192:110;4183:97"}>
                    {isSchemes ? "Прототип" : isPrototype ? "Чертежи" : ""}
                  </p>
                </div>
              </div>
            </button>
          )}
          {isDefault && (
            <>
              <button type="button" aria-pressed={false} onClick={() => setProperty("Prototype")} className="cursor-pointer relative rounded-[999px] shrink-0" data-name="Tab buttons" data-node-id="4183:217">
                <div aria-hidden className="absolute border border-[#4a66ac] border-solid inset-0 pointer-events-none rounded-[999px]" />
                <div className="flex flex-row items-center justify-center size-full">
                  <div className="content-stretch flex items-center justify-center px-[20px] py-[10px] relative size-full">
                    <p className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal leading-[1.4] relative shrink-0 text-[#183170] text-[18px] text-left tracking-[-0.09px] whitespace-nowrap" data-node-id="I4183:217;4183:97">
                      Прототип
                    </p>
                  </div>
                </div>
              </button>
              <button type="button" aria-pressed={false} onClick={() => setProperty("Schemes")} className="cursor-pointer relative rounded-[999px] shrink-0" data-name="Tab buttons" data-node-id="4183:229">
                <div aria-hidden className="absolute border border-[#4a66ac] border-solid inset-0 pointer-events-none rounded-[999px]" />
                <div className="flex flex-row items-center justify-center size-full">
                  <div className="content-stretch flex items-center justify-center px-[20px] py-[10px] relative size-full">
                    <p className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal leading-[1.4] relative shrink-0 text-[#183170] text-[18px] text-left tracking-[-0.09px] whitespace-nowrap" data-node-id="I4183:229;4183:97">{`Чертежи `}</p>
                  </div>
                </div>
              </button>
            </>
          )}
          {isSchemes && (
            <div role="button" tabIndex={0} aria-pressed="true" className="bg-[#4a66ac66] relative rounded-[999px] shrink-0" data-name="Tab buttons" data-node-id="4196:111">
              <div className="flex flex-row items-center justify-center size-full">
                <div className="content-stretch flex items-center justify-center px-[20px] py-[10px] relative size-full">
                  <p className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal leading-[1.4] relative shrink-0 text-[#183170] text-[18px] tracking-[-0.09px] whitespace-nowrap" data-node-id="I4196:111;4183:177">
                    Чертежи
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
        <div aria-hidden className="absolute border-[#7198f8] border-b border-solid inset-0 pointer-events-none rounded-[30px]" />
      </nav>
      <section className="absolute bg-[#ffffff1a] block border-2 border-[#7198f861] border-solid bottom-[49px] h-[620px] left-[131px] overflow-clip rounded-[30px] shadow-[-1px_1px_250px_-20px_#0000000d] w-[1000px]" data-name="Hero container" data-node-id={isSchemes ? "4309:398" : isPrototype ? "4309:385" : "4181:97"}>
        <figure className="absolute block inset-[4px_118px] rounded-[30px]" data-name="Image" data-node-id={isSchemes ? "4309:399" : isPrototype ? "4309:386" : "4182:96"}>
          {isDefault && (
            <>
              <div className="absolute aspect-[264/263] bottom-[51px] left-[-53px] rounded-[16px] top-[51px]" data-name="image 7" data-node-id="4183:235">
                <img alt="" className="absolute inset-0 max-w-none object-bottom pointer-events-none rounded-[16px] size-full" src={imgImage7} />
              </div>
              <div className="absolute bottom-[28px] h-[259px] right-[-4px] rounded-[16px] w-[262px]" data-name="image 6" data-node-id="4183:234">
                <img alt="" className="absolute inset-0 max-w-none object-bottom pointer-events-none rounded-[16px] size-full" src={imgImage6} />
              </div>
              <div className="absolute h-[268px] right-[-4px] rounded-[16px] top-[36px] w-[262px]" data-name="image 8" data-node-id="4183:233">
                <img alt="" className="absolute inset-0 max-w-none object-bottom pointer-events-none rounded-[16px] size-full" src={imgImage8} />
              </div>
            </>
          )}
        </figure>
        {isPrototype && (
          <>
            <Lightbox src="/assets/61e41d435c602598c1ddcf33e6fe198a9d7c0971.png" width={1152} height={896} closeIcon={false} label="Увеличить изображение" className="absolute bottom-[15px] h-[190px] right-[66px] rounded-[30px] w-[501px]" data-name="photo_2026-05-04_15-54-13 2" data-node-id="4309:391">
              <img alt="" className="absolute inset-0 max-w-none object-bottom pointer-events-none rounded-[30px] size-full" src={imgPhoto202605041554132} />
            </Lightbox>
            <Lightbox src="/assets/d9ae43f75e4de7a77380a40f9a6455c7c908b2cc.png" width={928} height={1152} closeIcon={false} label="Увеличить изображение" className="absolute aspect-[339/587] bottom-[15px] left-[67px] rounded-[30px] top-[14px]" data-name="image 11" data-node-id="4309:392">
              <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[30px]">
                <img alt="" className="absolute h-[103.75%] left-[-20.38%] max-w-none top-0 w-[144.89%]" src={imgImage11} />
              </div>
            </Lightbox>
            <div className="absolute h-[377px] right-[66px] rounded-[30px] top-[14px] w-[304px]" data-name="54ad044e_img_1K 1" data-node-id="4309:393">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={img54Ad044EImg1K1} />
            </div>
            <div className="absolute h-[216px] left-[407px] top-[175px] w-[219px]" data-name="287ef964_gemini-fotor-bg-remover-2026050512424 1" data-node-id="4309:394">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img alt="" className="absolute h-[133.94%] left-[-43.48%] max-w-none top-[-8.49%] w-[169.9%]" src={img287Ef964GeminiFotorBgRemover20260505124241} />
              </div>
            </div>
          </>
        )}
      </section>
      {isSchemes && (
        <>
          <div className="absolute bottom-[55px] h-[236px] left-[162px] w-[493px]" data-name="{FE454CCF-C330-4FD3-9E68-CCD8DA8CD45A} 1" data-node-id="4310:439">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute h-[105.79%] left-[-0.84%] max-w-none top-[-2.89%] w-[104.89%]" src={imgFe454CcfC3304Fd39E68Ccd8Da8Cd45A1} />
            </div>
          </div>
          <div className="-translate-x-1/2 absolute h-[377px] left-[calc(50%+9.5px)] top-[168px] w-[589px]" data-name="{E73A844B-5960-40BF-92E6-CDBFD593969C} 1" data-node-id="4310:438">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgE73A844B596040Bf92E6Cdbfd593969C1} />
          </div>
          <div className="absolute bottom-[55px] h-[242px] right-[190px] rounded-[30px] w-[425px]" data-name="image 56" data-node-id="4310:437">
            <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[30px]">
              <img alt="" className="absolute h-[116.26%] left-0 max-w-none top-[-13.78%] w-[101.93%]" src={imgImage60} />
            </div>
          </div>
        </>
      )}
    </div>
  );
}

type RefCompProps = {
  className?: string;
  property1?: "BW" | "InColor";
};

function RefComp({ className, property1 = "BW" }: RefCompProps) {
  const hover = useHover();
  const isInColor = hover.active || property1 === "InColor";
  return (
    <div {...hover.props} className={className || "h-[262px] relative rounded-[30px] w-[264px]"} data-node-id={isInColor ? "4211:398" : "4211:393"}>
      <div className="absolute h-[262px] left-0 top-0 w-[264px]" data-name="COLOR IMAGE" data-node-id={isInColor ? "4211:399" : "4211:394"}>
        <div className="absolute h-[262px] left-0 right-0 rounded-[30px] top-0" data-name="COLOR" data-node-id={isInColor ? "4211:400" : "4211:395"}>
          <img alt="" className={`absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full ${isInColor ? "" : "opacity-0"}`} src={imgColor2} />
        </div>
      </div>
      <div className="absolute h-[262px] left-0 mix-blend-luminosity top-0 w-[264px]" data-name="BW IMAGE" data-node-id={isInColor ? "4211:401" : "4211:396"}>
        <div className="absolute h-[262px] left-0 right-0 rounded-[30px] top-0" data-name="BW" data-node-id={isInColor ? "4211:402" : "4211:397"}>
          <img alt="" className={`absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full ${isInColor ? "opacity-0" : ""}`} src={imgColor2} />
        </div>
      </div>
    </div>
  );
}

type RefComp1Props = {
  className?: string;
  property1?: "BW" | "InColor";
};

function RefComp1({ className, property1 = "BW" }: RefComp1Props) {
  const hover = useHover();
  const isInColor = hover.active || property1 === "InColor";
  return (
    <div {...hover.props} className={className || "h-[262px] relative rounded-[30px] w-[264px]"} data-node-id={isInColor ? "4211:368" : "4211:363"}>
      <div className="absolute h-[262px] left-0 top-0 w-[264px]" data-name="COLOR IMAGE" data-node-id={isInColor ? "4211:369" : "4211:364"}>
        <div className="absolute h-[262px] left-0 right-0 rounded-[30px] top-0" data-name="COLOR" data-node-id={isInColor ? "4211:370" : "4211:365"}>
          <img alt="" className={`absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full ${isInColor ? "" : "opacity-0"}`} src={imgColor3} />
        </div>
      </div>
      <div className="absolute h-[262px] left-0 mix-blend-luminosity top-0 w-[264px]" data-name="BW IMAGE" data-node-id={isInColor ? "4211:371" : "4211:366"}>
        <div className="absolute h-[262px] left-0 right-0 rounded-[30px] top-0" data-name="BW" data-node-id={isInColor ? "4211:372" : "4211:367"}>
          <img alt="" className={`absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full ${isInColor ? "opacity-0" : ""}`} src={imgColor3} />
        </div>
      </div>
    </div>
  );
}

type RefComp2Props = {
  className?: string;
  property1?: "BW" | "InColor";
};

function RefComp2({ className, property1 = "BW" }: RefComp2Props) {
  const hover = useHover();
  const isInColor = hover.active || property1 === "InColor";
  return (
    <div {...hover.props} className={className || "h-[262px] relative rounded-[30px] w-[264px]"} data-node-id={isInColor ? "4211:338" : "4211:333"}>
      <div className="absolute h-[262px] left-0 top-0 w-[264px]" data-name="COLOR IMAGE" data-node-id={isInColor ? "4211:339" : "4211:334"}>
        <div className="absolute h-[262px] left-0 right-0 rounded-[30px] top-0" data-name="COLOR" data-node-id={isInColor ? "4211:340" : "4211:335"}>
          <img alt="" className={`absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full ${isInColor ? "" : "opacity-0"}`} src={imgColor4} />
        </div>
      </div>
      <div className="absolute h-[262px] left-0 mix-blend-luminosity top-0 w-[264px]" data-name="BW IMAGE" data-node-id={isInColor ? "4211:341" : "4211:336"}>
        <div className="absolute h-[262px] left-0 right-0 rounded-[30px] top-0" data-name="BW" data-node-id={isInColor ? "4211:342" : "4211:337"}>
          {property1 === "BW" && <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={imgColor4} />}
          {isInColor && (
            <div className="absolute inset-0 opacity-0 overflow-hidden pointer-events-none rounded-[30px]">
              <img alt="" className="absolute h-[193.45%] left-[-18.22%] max-w-none top-[-44.8%] w-[138.61%]" src={imgColor4} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

type RefComp3Props = {
  className?: string;
  property1?: "BW" | "InColor";
};

function RefComp3({ className, property1 = "BW" }: RefComp3Props) {
  const hover = useHover();
  const isInColor = hover.active || property1 === "InColor";
  return (
    <div {...hover.props} className={className || "h-[262px] relative rounded-[30px] w-[264px]"} data-node-id={isInColor ? "4211:214" : "4211:212"}>
      <div className="absolute h-[262px] left-0 top-0 w-[264px]" data-name="COLOR IMAGE" data-node-id={isInColor ? "4211:330" : "4211:318"}>
        <div className="absolute h-[262px] left-0 right-0 rounded-[30px] top-0" data-name="COLOR" data-node-id={isInColor ? "4211:215" : "4211:203"}>
          <div className={`absolute inset-0 overflow-hidden pointer-events-none rounded-[30px] ${isInColor ? "" : "opacity-0"}`}>
            <img alt="" className="absolute h-[193.45%] left-[-18.22%] max-w-none top-[-44.8%] w-[138.61%]" src={imgColor5} />
          </div>
        </div>
      </div>
      <div className="absolute h-[262px] left-0 mix-blend-luminosity top-0 w-[264px]" data-name="BW IMAGE" data-node-id={isInColor ? "4211:328" : "4211:308"}>
        <div className="absolute h-[262px] left-0 right-0 rounded-[30px] top-0" data-name="BW" data-node-id={isInColor ? "4211:216" : "4211:211"}>
          {property1 === "BW" && (
            <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[30px]">
              <img alt="" className="absolute h-[193.45%] left-[-18.22%] max-w-none top-[-44.8%] w-[138.61%]" src={imgColor5} />
            </div>
          )}
          {isInColor && <img alt="" className="absolute inset-0 max-w-none object-bottom opacity-0 pointer-events-none rounded-[30px] size-full" src={imgBw2} />}
        </div>
      </div>
    </div>
  );
}

type EffectProps = {
  className?: string;
  property1?: "Default" | "Variant2";
};

function Effect({ className, property1 = "Default" }: EffectProps) {
  const hover = useHover();
  const isVariant2 = hover.active || property1 === "Variant2";
  return (
    <div {...hover.props} className={className || "h-[3119px] relative rounded-[30px] w-[264px]"} data-node-id={isVariant2 ? "4210:140" : "4210:132"}>
      <div className={`absolute h-[262px] left-0 overflow-clip right-0 top-0 ${isVariant2 ? "" : "rounded-[30px]"}`} data-name="Image" data-node-id={isVariant2 ? "4210:141" : "4209:302"}>
        <div className="absolute h-[262px] left-0 right-0 rounded-[30px] top-0" data-name="orig 1" data-node-id={isVariant2 ? "4210:142" : "4209:283"}>
          <img alt="" className="absolute inset-0 max-w-none object-bottom pointer-events-none rounded-[30px] size-full" src={imgOrig1} />
        </div>
        <div className={`absolute inset-[0_1px] rounded-[30px] ${isVariant2 ? "backdrop-blur-[3.9px]" : "backdrop-blur-[0px]"}`} style={isVariant2 ? { backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 262 262' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='0.009999999776482582'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(8.0214e-16 13.1 -13.1 8.0214e-16 131 131)'><stop stop-color='rgba(0,0,0,1)' offset='0'/><stop stop-color='rgba(6,6,6,1)' offset='0.033954'/><stop stop-color='rgba(11,11,11,1)' offset='0.067909'/><stop stop-color='rgba(22,22,22,1)' offset='0.13582'/><stop stop-color='rgba(45,45,45,1)' offset='0.27163'/><stop stop-color='rgba(67,67,67,1)' offset='0.40745'/><stop stop-color='rgba(89,89,89,1)' offset='0.54327'/><stop stop-color='rgba(131,131,131,1)' offset='1'/></radialGradient></defs></svg>\")" } : { backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 262 262' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='0'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(8.0214e-16 13.1 -13.1 8.0214e-16 131 131)'><stop stop-color='rgba(0,0,0,1)' offset='0'/><stop stop-color='rgba(6,6,6,1)' offset='0.033954'/><stop stop-color='rgba(11,11,11,1)' offset='0.067909'/><stop stop-color='rgba(22,22,22,1)' offset='0.13582'/><stop stop-color='rgba(45,45,45,1)' offset='0.27163'/><stop stop-color='rgba(67,67,67,1)' offset='0.40745'/><stop stop-color='rgba(89,89,89,1)' offset='0.54327'/><stop stop-color='rgba(131,131,131,1)' offset='1'/></radialGradient></defs></svg>\")" }} data-node-id={isVariant2 ? "4210:143" : "4210:131"} />
        <div className="absolute bottom-[106px] h-[25px] right-[60px] w-[93px]" data-name="Text" data-node-id={isVariant2 ? "4210:144" : "4209:308"}>
          <p className={`-translate-x-1/2 [word-break:break-word] absolute bottom-[-28px] font-["Montserrat:Regular",sans-serif] font-normal leading-[1.4] left-[20.5px] text-[18px] text-black text-center top-[-19px] tracking-[-0.09px] w-[243px] ${isVariant2 ? "" : "opacity-0"}`} data-node-id={isVariant2 ? "4210:145" : "4209:288"}>
            Ningbo Toptraders International, «Пилюля»
          </p>
        </div>
      </div>
    </div>
  );
}

type ImageProps = {
  className?: string;
  property1?: "Default" | "Variant2";
};

function Image({ className, property1 = "Default" }: ImageProps) {
  const hover = useHover();
  const isVariant2 = hover.active || property1 === "Variant2";
  return (
    <div {...hover.props} className={className || "relative size-[264px]"} data-node-id={isVariant2 ? "4179:100" : "4179:98"}>
      <div aria-hidden className="absolute inset-0 rounded-[30px]" role="presentation" data-name="Image" data-node-id={isVariant2 ? "4179:101" : "4130:94"}>
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={isVariant2 ? imgImage1 : imgImage} />
      </div>
    </div>
  );
}

type Image1Props = {
  className?: string;
  property1?: "Default" | "Variant2";
};

function Image1({ className, property1 = "Default" }: Image1Props) {
  const hover = useHover();
  const isVariant2 = hover.active || property1 === "Variant2";
  return (
    <div {...hover.props} className={className || "relative size-[264px]"} data-node-id={isVariant2 ? "4178:144" : "4178:142"}>
      <img alt="" className="absolute block inset-0 max-w-none size-full" height="264" src={isVariant2 ? imgProperty1Variant2 : imgProperty1Default} width="264" />
    </div>
  );
}

type Image2Props = {
  className?: string;
  property1?: "Default" | "Variant2";
};

function Image2({ className, property1 = "Default" }: Image2Props) {
  const hover = useHover();
  const isVariant2 = hover.active || property1 === "Variant2";
  return (
    <div {...hover.props} className={className || "relative size-[264px]"} data-node-id={isVariant2 ? "4178:186" : "4178:184"}>
      <img alt="" className="absolute block inset-0 max-w-none size-full" height="264" src={isVariant2 ? imgProperty1Variant3 : imgProperty1Default1} width="264" />
    </div>
  );
}

type ImageColorProps = {
  className?: string;
  property1?: "BW" | "Variant2";
};

function ImageColor({ className, property1 = "BW" }: ImageColorProps) {
  const hover = useHover();
  const isVariant2 = hover.active || property1 === "Variant2";
  return (
    <div {...hover.props} className={className || "overflow-clip relative rounded-[30px] size-[264px]"} data-node-id={isVariant2 ? "4177:102" : "4173:105"}>
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={isVariant2 ? imgProperty1Variant4 : imgProperty1Bw} />
    </div>
  );
}

function NavItems() {
  return (
    <nav aria-label="Разделы сайта" className="site-nav -translate-x-1/2 [word-break:break-word] backdrop-blur-[15px] bg-[#ffffff66] content-stretch cursor-pointer fixed flex font-['Montserrat:Bold',sans-serif] font-bold gap-[27px] items-center leading-[0] left-[calc(50%+18.5px)] overflow-clip px-[24px] py-[20px] rounded-[100px] text-[#183170] text-[14px] text-center top-[5px] tracking-[-0.35px] whitespace-nowrap z-[9999]" data-name="Nav Items" data-node-id="4198:340">
      <Anchor to="eco" nodeId="4198:341">Эко-подход</Anchor>
      <Anchor to="domestic" nodeId="4198:342">Domestic recycling</Anchor>
      <Anchor to="art" nodeId="4198:343">Art recycling</Anchor>
    </nav>
  );
}

function Navigation1() {
  return <div className="h-[148px] max-w-[1500px] relative shrink-0 w-full" data-name="Navigation" data-node-id="I4198:226;2251:634" />;
}

function Navigation() {
  return (
    <nav className="h-[131px] relative shrink-0 w-full" data-name="Navigation" data-node-id="4198:226">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center relative size-full">
          <Navigation1 />
        </div>
      </div>
    </nav>
  );
}

function Component3() {
  return (
    <div className="-translate-x-1/2 absolute bottom-0 left-[calc(50%+0.5px)] rounded-[54px] top-[-86px] w-[907px]" data-name="Обложка" data-node-id="I4198:229;2248:291">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[54px] size-full" src={img} />
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute flex items-center justify-center left-[657px] size-[126.602px] top-[21px]" data-node-id="I4198:229;4123:400">
          <div className="flex-none rotate-[-18.57deg]">
            <div className="relative size-[99.968px]" data-name="image-no-bg-preview (carve.photos) 1">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageNoBgPreviewCarvePhotos1} />
            </div>
          </div>
        </div>
        <div className="absolute left-[575px] size-[249px] top-[169px]" data-name="image-no-bg-preview (carve.photos) (1) 1" data-node-id="I4198:229;4123:402">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageNoBgPreviewCarvePhotos11} />
        </div>
        <div className="absolute flex h-[194.45px] items-center justify-center right-[240.51px] top-[40px] w-[213.493px]" data-node-id="I4198:229;4123:401">
          <div className="flex-none rotate-[17.08deg]">
            <div className="h-[148.855px] relative w-[177.612px]" data-name="image-no-bg-preview (carve.photos) (2) 1">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageNoBgPreviewCarvePhotos21} />
            </div>
          </div>
        </div>
      </div>
      <div aria-hidden className="absolute border-[#ffffff80] border-l-2 border-r-2 border-solid border-t-2 inset-0 pointer-events-none rounded-[54px] shadow-[0px_-4px_20px_0px_#0000001a]" />
    </div>
  );
}

function Header({ scale }: { scale: number }) {
  return (
    <header className="relative flex w-full shrink-0 flex-col items-start" data-name="Header" data-node-id="4198:227">
      <h1 className="[word-break:break-word] block font-['Merriweather:Regular',sans-serif] font-normal h-[249px] leading-[0.85] min-w-full relative shrink-0 text-[#4a66ac] text-[96px] text-center tracking-[-4.8px] w-[min-content] whitespace-pre-wrap" style={{ fontVariationSettings: '"wdth" 100' }} data-node-id="4198:228">
        {`Три взгляда `}
        <br aria-hidden />
        на вторую жизнь вещей
      </h1>
      <div className="relative -mt-[16px] w-full shrink-0">
        <div className="sticky z-10 h-[448px] w-full bg-white" style={{ top: `calc(100dvh * ${0.5 / scale} - 224px)` }} data-name="Hero image" data-node-id="4198:229">
          <div className="absolute inset-x-0 bottom-0 h-[362px] rounded-[30px] bg-[#7198f8]">
            <Component3 />
          </div>
        </div>
        <div aria-hidden="true" style={{ height: `calc(100dvh * ${0.5 / scale} + 120px)` }} />
      </div>
    </header>
  );
}

function TextEco() {
  return (
    <div className="content-stretch flex flex-col gap-[36px] items-start relative shrink-0 w-full" data-name="Text Eco" data-node-id="4242:320">
      <p className="leading-[0.9] min-w-full relative shrink-0 text-[#4a66ac] text-[55px] tracking-[-1.65px] w-[min-content]" data-node-id="4198:1042">
        Как эко-дизайн стал системой
      </p>
      <div className="h-[384px] leading-[0] relative shrink-0 text-[#6f6f6f] text-[18px] tracking-[-0.09px] w-[456px] whitespace-pre-wrap" data-node-id="4198:1043">
        <p className="leading-[1.4] mb-0">{`Экологический дизайн (эко-дизайн) сформировался во второй половине XX века `}</p>
        <p className="leading-[1.4] mb-0">{`как ответ на рост отходов и истощение ресурсов. Концепция стремится сбалансировать потребности человека `}</p>
        <p className="leading-[1.4]">{`и воздействие на окружающую среду, опираясь на принципы сокращения отходов, экономики замкнутого цикла и повышения качества жизни. `}</p>
      </div>
    </div>
  );
}

function Text() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Montserrat:Regular',sans-serif] font-normal items-start relative shrink-0 w-[476px]" data-name="Text" data-node-id="4198:1040">
      <TextEco />
      <div className="absolute bottom-[167px] h-[203px] leading-[0] left-0 text-[#6f6f6f] text-[18px] tracking-[-0.09px] translate-y-full w-[456px] whitespace-pre-wrap" data-node-id="4198:1044">
        <p className="leading-[1.4] mb-0">{`Ключевые стратегии включают долговечность (отказ от запланированного устаревания), перерабатываемость, энергоэффективность `}</p>
        <p className="leading-[1.4] mb-0">{`и анализ жизненного цикла продукта — `}</p>
        <p className="leading-[1.4]">от добычи сырья до утилизации или повторного рождения.</p>
      </div>
    </div>
  );
}

function Component4() {
  return (
    <div className="bg-white h-[768px] relative shrink-0 w-full" data-name="Обзор подхода_1" id="eco" data-node-id="4198:1039">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[101px] items-center justify-center px-[76px] py-[111px] relative size-full">
          <Text />
          <div className="h-[576px] pointer-events-none relative rounded-[30px] shrink-0 w-[552px]" data-name="Airbrush-IMAGE-ENHANCER-1777905914220-177790591422-edited-free (carve.photos) 1" data-node-id="4198:1045">
            <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[30px] size-full" src={imgAirbrushImageEnhancer1777905914220177790591422EditedFreeCarvePhotos1} />
            <div aria-hidden className="absolute border border-[#4a66ac73] border-solid inset-0 rounded-[30px]" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Text1() {
  return (
    <div className="[word-break:break-word] absolute content-stretch flex flex-col font-['Montserrat:Regular',sans-serif] font-normal gap-[20px] inset-[39px_0_54px_0] items-start" data-name="Text 1" data-node-id="4198:1058">
      <p className="leading-[1.05] relative shrink-0 text-[25px] text-black tracking-[-1px] w-full" data-node-id="4198:1059">
        База знаний
      </p>
      <div className="leading-[0] relative shrink-0 text-[#6f6f6f] text-[18px] tracking-[-0.09px] w-full whitespace-pre-wrap" data-node-id="4198:1060">
        <p className="leading-[1.4] mb-0">{`Создание единой базы знаний `}</p>
        <p className="leading-[1.4] mb-0">{`о материалах, соединениях `}</p>
        <p className="leading-[1.4]">и мощностях переработчиков</p>
      </div>
    </div>
  );
}

function IconLockup1() {
  return (
    <section aria-label="Area product benefit 1 of 4" className="absolute block border-[#93a6d6] border-solid border-t bottom-[2px] left-0 rounded-[30px] top-px w-[357px]" data-name="Icon lockup 1" data-node-id="4198:1056">
      <Text1 />
    </section>
  );
}

function Text2() {
  return (
    <div className="[word-break:break-word] absolute content-stretch flex flex-col font-['Montserrat:Regular',sans-serif] font-normal gap-[20px] items-start left-0 right-0 top-[38px]" data-name="Text 2" data-node-id="4198:1063">
      <p className="leading-[1.05] relative shrink-0 text-[25px] text-black tracking-[-1px] w-[328px]" data-node-id="4198:1064">
        Стандартизация метрик
      </p>
      <div className="leading-[0] min-w-full relative shrink-0 text-[#6f6f6f] text-[18px] tracking-[-0.09px] w-[min-content] whitespace-pre-wrap" data-node-id="4198:1065">
        <p className="leading-[1.4] mb-0">{`Индекс перерабатываемости `}</p>
        <p className="leading-[1.4]">для объективного сравнения продуктов</p>
      </div>
    </div>
  );
}

function IconLockup2() {
  return (
    <section aria-label="Area product benefit 2 of 4" className="-translate-x-1/2 absolute block border-[#93a6d6] border-solid border-t bottom-[19px] left-1/2 rounded-[30px] top-px w-[360px]" data-name="Icon lockup 2" data-node-id="4198:1061">
      <Text2 />
    </section>
  );
}

function Text3() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Montserrat:Regular',sans-serif] font-normal gap-[15px] h-[167px] items-start relative shrink-0 w-[359px]" data-name="Text 3" data-node-id="4198:1068">
      <p className="leading-[1.05] relative shrink-0 text-[25px] text-black tracking-[-1px] w-full" data-node-id="4198:1069">
        ИИ-дизайн
      </p>
      <div className="h-[130px] leading-[0] relative shrink-0 text-[#6f6f6f] text-[18px] tracking-[-0.09px] w-full whitespace-pre-wrap" data-node-id="4198:1070">
        <p className="leading-[1.4] mb-0">{`Оптимизация продуктов под требования переработки, `}</p>
        <p className="leading-[1.4] mb-0">{`что позволяет сохранять прочность `}</p>
        <p className="leading-[1.4]">и эстетику</p>
      </div>
    </div>
  );
}

function IconLockup3() {
  return (
    <section aria-label="Area product benefit 3 of 4" className="absolute bottom-[3px] content-stretch flex flex-col items-start min-w-[265px] pr-[40px] py-[40px] right-0 rounded-[30px] top-0 w-[359px]" data-name="Icon lockup 3" data-node-id="4198:1066">
      <div aria-hidden className="absolute border-[#93a6d6] border-solid border-t inset-0 pointer-events-none rounded-[30px]" />
      <Text3 />
    </section>
  );
}

function Frame2147236715() {
  return (
    <div className="absolute bottom-[46px] h-[267px] left-[4px] right-0" data-node-id="4198:1055">
      <IconLockup1 />
      <IconLockup2 />
      <IconLockup3 />
    </div>
  );
}

function Frame2147236740() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-[4px] top-[14px]" data-node-id="4306:478">
      <p className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal leading-[0.9] relative shrink-0 text-[#4a66ac] text-[60px] tracking-[-1.8px] w-[471px]" data-node-id="4198:1071">
        Современные тенденции
      </p>
    </div>
  );
}

function IconsModule() {
  return (
    <div className="-translate-x-1/2 absolute h-[484px] left-1/2 top-0 w-[1128px]" data-name="Icons module" data-node-id="4198:1054">
      <Frame2147236715 />
      <Frame2147236740 />
    </div>
  );
}

function Frame2147236739() {
  return (
    <div className="absolute bottom-[60px] content-stretch flex flex-col h-[384px] items-center justify-center left-[76px] py-[10px] right-[76px]" data-node-id="4306:476">
      <IconsModule />
    </div>
  );
}

function Component5() {
  return (
    <div className="bg-white h-[546px] overflow-clip relative shrink-0 w-full" data-name="СоврТенденции_ЭкоПодход" data-node-id="4198:1053">
      <Frame2147236739 />
    </div>
  );
}

function Row1() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-[264px]" data-name="Row1" data-node-id="4242:316">
      <ImageColor className="h-[264px] relative rounded-[30px] shrink-0 w-full" />
      <Image2 className="relative shrink-0 size-[264px]" />
    </div>
  );
}

function Row2() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-[264px]" data-name="Row2" data-node-id="4242:318">
      <Image1 className="relative shrink-0 size-[264px]" />
      <Image className="h-[264px] relative shrink-0 w-full" />
    </div>
  );
}

function Frame2147236724() {
  return (
    <div className="absolute content-stretch flex gap-[24px] items-center left-0 top-[31.5px]" data-node-id="4242:304">
      <Row1 />
      <Row2 />
    </div>
  );
}

function TextProjeccts() {
  return (
    <div className="[word-break:break-word] absolute bottom-0 content-stretch flex flex-col font-['Montserrat:Regular',sans-serif] font-normal items-start leading-[0] overflow-clip right-[-36px] top-0 w-[455px]" data-name="Text Projeccts" data-node-id="4242:306">
      <div className="flex flex-col justify-center min-w-full relative shrink-0 text-[#4a66ac] text-[60px] tracking-[-1.8px] w-[min-content]" data-node-id="4198:1102">
        <h4 className="block leading-[0.9]">Примеры проектов</h4>
      </div>
      <div className="flex flex-col h-[471px] justify-center relative shrink-0 text-[#0000008c] text-[18px] tracking-[-0.09px] w-[357px] whitespace-pre-wrap" data-node-id="4198:1103">
        <p className="leading-[1.4] mb-0">{`Японские проекты иллюстрируют философию mottainai («стыдно выбрасывать»). `}</p>
        <p className="leading-[1.4] mb-0">{`Студия We+ создала «Remli» — лампу `}</p>
        <p className="leading-[1.4] mb-0">{`из материала, изготовленного `}</p>
        <p className="leading-[1.4] mb-0">из городского строительного мусора, стекла и керамики</p>
        <p className="leading-[1.4] mb-0">{`Shellmet — каска для рыбаков `}</p>
        <p className="leading-[1.4] mb-0">{`из панцирей морских гребешков `}</p>
        <p className="leading-[1.4] mb-0">и переработанного пластика: прочнее обычной на 30% и перерабатывается повторно.</p>
        <p className="leading-[1.4]">Fabula inc. представила стул из пищевых отходов (капуста, кофе) материал прочнее бетона — съедобный и пригодный для аварийных убежищ.</p>
      </div>
    </div>
  );
}

function Frame2147236725() {
  return (
    <div className="h-[615px] relative shrink-0 w-[1094px]" data-node-id="4242:308">
      <Frame2147236724 />
      <TextProjeccts />
    </div>
  );
}

function Component6() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="Проекты" data-node-id="4198:1097">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-between px-[76px] py-[86px] relative size-full">
          <Frame2147236725 />
        </div>
      </div>
    </div>
  );
}

function Title() {
  return (
    <div className="[word-break:break-word] absolute font-['Montserrat:Regular',sans-serif] font-normal h-[254px] left-0 right-[43px] top-[35px]" data-name="Title" data-node-id="4198:1117">
      <p className="absolute leading-[0.9] left-0 text-[#4a66ac] text-[60px] top-0 tracking-[-1.8px] w-[407px]" data-node-id="4198:1118">
        Целевая аудитория
      </p>
      <p className="absolute bottom-[127px] h-[120px] leading-[1.4] left-0 right-[24px] text-[#6f6f6f] text-[18px] tracking-[-0.09px] translate-y-full" data-node-id="4198:1119">
        Пожилые люди (70–80 лет), которые ежедневно принимают несколько препаратов в разное время и испытывают трудности из-за возрастных изменений памяти и зрения.
      </p>
    </div>
  );
}

function ListItem1() {
  return (
    <section aria-label="Area value prop 1 of 4" className="relative rounded-[30px] shrink-0 w-full" data-name="List Item 1" data-node-id="4198:1121">
      <div aria-hidden className="absolute border-[#93a6d6] border-solid border-t inset-0 pointer-events-none rounded-[30px]" />
      <div className="flex flex-row justify-center size-full">
        <div className="[word-break:break-word] content-stretch flex gap-[30px] items-start justify-center pl-[20px] pr-[80px] py-[20px] relative size-full text-[18px] tracking-[-0.09px]">
          <p className="font-['Montserrat:Bold',sans-serif] font-bold leading-[1.4] relative shrink-0 text-[#6f6f6f] whitespace-nowrap" data-node-id="4198:1122">
            01
          </p>
          <div className="flex-[1_0_0] font-['Montserrat:Regular',sans-serif] font-normal leading-[0] min-w-px relative text-[#183170] whitespace-pre-wrap" data-node-id="4198:1123">
            <p className="leading-[1.4] mb-0">{`Путают время приёма `}</p>
            <p className="leading-[1.4]">или пропускают дозу</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ListItem2() {
  return (
    <section aria-label="Area value prop 2 of 4" className="relative rounded-[30px] shrink-0 w-full" data-name="List Item 2" data-node-id="4198:1124">
      <div aria-hidden className="absolute border-[#93a6d6] border-solid border-t inset-0 pointer-events-none rounded-[30px]" />
      <div className="flex flex-row justify-center size-full">
        <div className="[word-break:break-word] content-stretch flex gap-[30px] items-start justify-center pl-[20px] pr-[80px] py-[20px] relative size-full text-[18px] tracking-[-0.09px]">
          <p className="font-['Montserrat:Bold',sans-serif] font-bold leading-[1.4] relative shrink-0 text-[#6f6f6f] whitespace-nowrap" data-node-id="4198:1125">
            02
          </p>
          <div className="flex-[1_0_0] font-['Montserrat:Regular',sans-serif] font-normal leading-[0] min-w-px relative text-[#183170] whitespace-pre-wrap" data-node-id="4198:1126">
            <p className="leading-[1.4] mb-0">{`Не пользуются смартфоном `}</p>
            <p className="leading-[1.4]">и сложной электроникой</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ListItem3() {
  return (
    <section aria-label="Area value prop 3 of 4" className="relative rounded-[30px] shrink-0 w-full" data-name="List Item 3" data-node-id="4198:1127">
      <div aria-hidden className="absolute border-[#93a6d6] border-solid border-t inset-0 pointer-events-none rounded-[30px]" />
      <div className="flex flex-row justify-center size-full">
        <div className="[word-break:break-word] content-stretch flex gap-[30px] items-start justify-center leading-[1.4] pl-[20px] pr-[80px] py-[20px] relative size-full text-[18px] tracking-[-0.09px]">
          <p className="font-['Montserrat:Bold',sans-serif] font-bold relative shrink-0 text-[#6f6f6f] whitespace-nowrap" data-node-id="4198:1128">
            03
          </p>
          <p className="flex-[1_0_0] font-['Montserrat:Regular',sans-serif] font-normal min-w-px relative text-[#183170]" data-node-id="4198:1129">
            Испытывают тревогу, что могут ошибиться
          </p>
        </div>
      </div>
    </section>
  );
}

function ListItem4() {
  return (
    <section aria-label="Area value prop 4 of 4" className="relative rounded-[30px] shrink-0 w-full" data-name="List Item 4" data-node-id="4198:1130">
      <div aria-hidden className="absolute border-[#93a6d6] border-solid border-t inset-0 pointer-events-none rounded-[30px]" />
      <div className="flex flex-row justify-center size-full">
        <div className="[word-break:break-word] content-stretch flex gap-[30px] items-start justify-center pl-[20px] pr-[80px] py-[20px] relative size-full text-[18px] tracking-[-0.09px]">
          <p className="font-['Montserrat:Bold',sans-serif] font-bold leading-[1.4] relative shrink-0 text-[#6f6f6f] whitespace-nowrap" data-node-id="4198:1131">
            04
          </p>
          <div className="flex-[1_0_0] font-['Montserrat:Regular',sans-serif] font-normal leading-[0] min-w-px relative text-[#183170] whitespace-pre-wrap" data-node-id="4198:1132">
            <p className="leading-[1.4] mb-0">{`Часто живут одни, но родственники навещают раз `}</p>
            <p className="leading-[1.4]">в неделю</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function List() {
  return (
    <div className="absolute content-stretch flex flex-col h-[290px] items-start justify-center left-[48px] right-0 top-[364px]" data-name="List" data-node-id="4198:1120">
      <ListItem1 />
      <ListItem2 />
      <ListItem3 />
      <ListItem4 />
    </div>
  );
}

function Text4() {
  return (
    <div className="h-[728px] relative shrink-0 w-[517px]" data-name="Text" data-node-id="4198:1116">
      <div aria-hidden className="absolute border-[#93a6d6] border-solid border-t inset-0 pointer-events-none" />
      <Title />
      <List />
    </div>
  );
}

function Image3() {
  return (
    <div className="h-[673px] relative rounded-[30px] shrink-0 w-[549px]" data-name="Image" data-node-id="4198:1133">
      <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[30px]">
        <img
          alt="A render of three white cylindrical columns, against a warm creme background
"
          className="absolute max-w-none object-cover rounded-[30px] size-full"
          src={imgImage2}
        />
        <div className="absolute bg-[#0000000f] inset-0 rounded-[30px]" />
      </div>
    </div>
  );
}

function FeaturesCarousel() {
  return (
    <section className="absolute bottom-[39px] content-stretch flex gap-[60px] items-start pb-[93px] pr-[33px] right-[43px] top-[39px] w-[1158px]" data-name="Features carousel" data-node-id="4198:1115">
      <Text4 />
      <Image3 />
    </section>
  );
}

function Component7() {
  return (
    <div className="bg-white h-[822px] overflow-clip relative shrink-0 w-full" data-name="ЦА_Эко" data-node-id="4198:1114">
      <FeaturesCarousel />
    </div>
  );
}

function Frame2147236708() {
  return (
    <div className="content-stretch flex h-[125px] items-start relative shrink-0 w-full" data-node-id="4286:453">
      <p className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal leading-[1.05] opacity-70 relative shrink-0 text-[#183170] text-[25px] tracking-[-1px] w-[283px]" data-node-id="4286:454">
        Обтекаемый корпус, удобная форма контейнера, крупные элементы
      </p>
    </div>
  );
}

function Frame3() {
  return (
    <div className="h-[192px] relative rounded-[30px] shrink-0 w-full" data-node-id="4286:452">
      <div aria-hidden className="absolute border border-[#4a66accc] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center pb-[36px] pl-[26px] pr-[28px] pt-[38px] relative size-full">
          <Frame2147236708 />
        </div>
      </div>
    </div>
  );
}

function Frame2147236707() {
  return (
    <div className="h-[82px] relative shrink-0 w-full" data-node-id="4286:456">
      <div className="content-stretch flex items-start pr-[26px] relative size-full">
        <p className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal leading-[1.05] opacity-70 relative shrink-0 text-[#183170] text-[25px] tracking-[-1px] w-[308px]" data-node-id="4286:457">
          В комплекте многоразовые виниловые наклейки
        </p>
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="h-[192px] relative rounded-[30px] shrink-0 w-full" data-node-id="4286:455">
      <div aria-hidden className="absolute border border-[#4a66accc] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <div className="content-stretch flex flex-col items-start pb-[7px] pt-[38px] px-[26px] relative size-full">
        <Frame2147236707 />
      </div>
    </div>
  );
}

function Frame2147236709() {
  return (
    <div className="content-stretch flex h-[71px] items-start relative shrink-0 w-full" data-node-id="4286:459">
      <p className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal leading-[1.05] opacity-70 relative shrink-0 text-[#183170] text-[25px] tracking-[-1px] w-[279px]" data-node-id="4286:460">
        Настройка с помощью трех кнопок: ▲/▼, кнопка подтверждения ОК
      </p>
    </div>
  );
}

function Frame5() {
  return (
    <div className="h-[192px] relative rounded-[30px] shrink-0 w-full" data-node-id="4286:458">
      <div aria-hidden className="absolute border border-[#4a66accc] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <div className="content-stretch flex flex-col items-start pb-[73px] pt-[38px] px-[26px] relative size-full">
        <Frame2147236709 />
      </div>
    </div>
  );
}

function Frame2147236717() {
  return (
    <div className="absolute bottom-[85px] content-stretch flex flex-col gap-[30px] items-start justify-center right-[180px] top-[67px] w-[352px]" data-node-id="4286:451">
      <Frame3 />
      <Frame4 />
      <Frame5 />
    </div>
  );
}

function Frame2147236737() {
  return (
    <div className="h-[371px] relative shrink-0 w-full" data-node-id="4286:463">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center pb-[12px] pt-[48px] px-[12px] relative size-full">
          <div className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal h-[315px] leading-[0] relative shrink-0 text-[#183170] text-[30px] tracking-[-1.2px] w-full whitespace-pre-wrap" data-node-id="4286:464">
            <p className="leading-[1.05] mb-0">{`Таблетница с голосовыми `}</p>
            <p className="leading-[1.05] mb-0">{`и световыми напоминаниями, кнопкой подтверждения приёма и цветной маркировкой контейнеров. `}</p>
            <p className="leading-[1.05]">Вторпластик (rPP), древесно-полимерный композит, rTPE, природные красители.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame2147236738() {
  return (
    <div className="absolute bottom-[111px] content-stretch flex flex-col h-[395px] items-start left-[190px] pb-[21px] rounded-[30px] w-[418px]" data-node-id="4286:462">
      <div aria-hidden className="absolute border-[#4a66ac40] border-b-4 border-solid border-t-4 inset-[-2px_0] pointer-events-none rounded-[30px]" />
      <Frame2147236737 />
    </div>
  );
}

function Component8() {
  return (
    <div className="bg-white h-[802px] overflow-clip relative shrink-0 w-[1280px]" data-name="КОНЦЕПЦИЯ_АРТРЕС" data-node-id="4286:450">
      <Frame2147236717 />
      <div className="absolute bg-[#4a66ac1a] bottom-[85px] h-[442px] left-[172px] rounded-[30px] w-[454px]" data-node-id="4286:461" />
      <Frame2147236738 />
      <div className="[word-break:break-word] absolute font-['Montserrat:Regular',sans-serif] font-normal h-[76px] leading-[0] left-[172px] text-[#4a66ac] text-[80px] top-[157px] tracking-[-2.4px] w-[545px]" data-node-id="4286:465">
        <p className="leading-[0.9] mb-0">Концепция</p>
        <p className="leading-[0.9]">​</p>
      </div>
    </div>
  );
}

function Text5() {
  return (
    <div className="absolute bottom-[106px] h-[25px] right-[60px] w-[93px]" data-name="Text" data-node-id="I4211:136;4209:308">
      <div className="-translate-x-1/2 [word-break:break-word] absolute bottom-[-28px] font-['Montserrat:Regular',sans-serif] font-normal leading-[0] left-[20.5px] opacity-0 text-[18px] text-black text-center top-[-19px] tracking-[-0.09px] w-[243px] whitespace-pre-wrap" data-node-id="I4211:136;4209:288">
        <p className="leading-[1.4] mb-0">{`AdhereTech, `}</p>
        <p className="leading-[1.4]">{`Wireless Pill Bottle `}</p>
      </div>
    </div>
  );
}

function Image4() {
  return (
    <div className="absolute h-[262px] left-0 overflow-clip right-0 rounded-[30px] top-0" data-name="Image" data-node-id="I4211:136;4209:302">
      <div className="absolute h-[262px] left-0 right-0 rounded-[30px] top-0" data-name="orig 1" data-node-id="I4211:136;4209:283">
        <img alt="" className="absolute inset-0 max-w-none object-bottom pointer-events-none rounded-[30px] size-full" src={imgOrig2} />
      </div>
      <div className="absolute backdrop-blur-[0px] inset-[0_1px] rounded-[30px]" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 262 262' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='0'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(8.0214e-16 13.1 -13.1 8.0214e-16 131 131)'><stop stop-color='rgba(0,0,0,1)' offset='0'/><stop stop-color='rgba(6,6,6,1)' offset='0.033954'/><stop stop-color='rgba(11,11,11,1)' offset='0.067909'/><stop stop-color='rgba(22,22,22,1)' offset='0.13582'/><stop stop-color='rgba(45,45,45,1)' offset='0.27163'/><stop stop-color='rgba(67,67,67,1)' offset='0.40745'/><stop stop-color='rgba(89,89,89,1)' offset='0.54327'/><stop stop-color='rgba(131,131,131,1)' offset='1'/></radialGradient></defs></svg>\")" }} data-node-id="I4211:136;4210:131" />
      <Text5 />
    </div>
  );
}

function Text6() {
  return (
    <div className="absolute bottom-[106px] h-[25px] right-[60px] w-[93px]" data-name="Text" data-node-id="I4211:155;4209:308">
      <div className="-translate-x-1/2 [word-break:break-word] absolute bottom-[-28px] font-['Montserrat:Regular',sans-serif] font-normal leading-[0] left-[20.5px] opacity-0 text-[18px] text-black text-center top-[-19px] tracking-[-0.09px] w-[243px] whitespace-pre-wrap" data-node-id="I4211:155;4209:288">
        <p className="leading-[1.4] mb-0">{`Hero Health, `}</p>
        <p className="leading-[1.4]">{`Pill Dispenser `}</p>
      </div>
    </div>
  );
}

function Image5() {
  return (
    <div className="absolute h-[262px] left-0 overflow-clip right-0 rounded-[30px] top-0" data-name="Image" data-node-id="I4211:155;4209:302">
      <div className="absolute h-[262px] left-0 right-0 rounded-[30px] top-0" data-name="orig 1" data-node-id="I4211:155;4209:283">
        <img alt="" className="absolute inset-0 max-w-none object-bottom pointer-events-none rounded-[30px] size-full" src={imgOrig3} />
      </div>
      <div className="absolute backdrop-blur-[0px] inset-[0_1px] rounded-[30px]" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 262 262' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='0'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(8.0214e-16 13.1 -13.1 8.0214e-16 131 131)'><stop stop-color='rgba(0,0,0,1)' offset='0'/><stop stop-color='rgba(6,6,6,1)' offset='0.033954'/><stop stop-color='rgba(11,11,11,1)' offset='0.067909'/><stop stop-color='rgba(22,22,22,1)' offset='0.13582'/><stop stop-color='rgba(45,45,45,1)' offset='0.27163'/><stop stop-color='rgba(67,67,67,1)' offset='0.40745'/><stop stop-color='rgba(89,89,89,1)' offset='0.54327'/><stop stop-color='rgba(131,131,131,1)' offset='1'/></radialGradient></defs></svg>\")" }} data-node-id="I4211:155;4210:131" />
      <Text6 />
    </div>
  );
}

function Text7() {
  return (
    <div className="absolute bottom-[106px] h-[25px] right-[60px] w-[93px]" data-name="Text" data-node-id="I4211:164;4209:308">
      <p className="-translate-x-1/2 [word-break:break-word] absolute bottom-[-28px] font-['Montserrat:Regular',sans-serif] font-normal leading-[1.4] left-[20.5px] opacity-0 text-[18px] text-black text-center top-[-19px] tracking-[-0.09px] w-[243px] whitespace-pre-wrap" data-node-id="I4211:164;4209:288">{`Abhinav Sircar,  «Medicube» `}</p>
    </div>
  );
}

function Image6() {
  return (
    <div className="absolute h-[262px] left-0 overflow-clip right-0 rounded-[30px] top-0" data-name="Image" data-node-id="I4211:164;4209:302">
      <div className="absolute h-[262px] left-0 right-0 rounded-[30px] top-0" data-name="orig 1" data-node-id="I4211:164;4209:283">
        <img alt="" className="absolute inset-0 max-w-none object-bottom pointer-events-none rounded-[30px] size-full" src={imgOrig4} />
      </div>
      <div className="absolute backdrop-blur-[0px] inset-[0_1px] rounded-[30px]" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 262 262' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='0'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(8.0214e-16 13.1 -13.1 8.0214e-16 131 131)'><stop stop-color='rgba(0,0,0,1)' offset='0'/><stop stop-color='rgba(6,6,6,1)' offset='0.033954'/><stop stop-color='rgba(11,11,11,1)' offset='0.067909'/><stop stop-color='rgba(22,22,22,1)' offset='0.13582'/><stop stop-color='rgba(45,45,45,1)' offset='0.27163'/><stop stop-color='rgba(67,67,67,1)' offset='0.40745'/><stop stop-color='rgba(89,89,89,1)' offset='0.54327'/><stop stop-color='rgba(131,131,131,1)' offset='1'/></radialGradient></defs></svg>\")" }} data-node-id="I4211:164;4210:131" />
      <Text7 />
    </div>
  );
}

function Component9() {
  return (
    <div className="bg-white h-[970px] overflow-clip relative shrink-0 w-full" data-name="Аналоги_Эко" data-node-id="4210:148">
      <p className="[word-break:break-word] absolute font-['Montserrat:Regular',sans-serif] font-normal leading-[0.9] left-[76px] text-[#4a66ac] text-[60px] top-[46px] tracking-[-1.8px] w-[317px]" data-node-id="4210:160">
        Аналоги
      </p>
      <p className="[word-break:break-word] absolute font-['Montserrat:Regular',sans-serif] font-normal leading-[0.9] left-[77px] text-[#4a66ac] text-[60px] top-[497px] tracking-[-1.8px] w-[362px]" data-node-id="4211:199">
        Референсы
      </p>
      <Effect className="absolute h-[295px] left-[76px] rounded-[30px] top-[160px] w-[264px]" />
      <div className="absolute h-[3119px] left-[364px] rounded-[30px] top-[160px] w-[264px]" data-name="Analog 2" tabIndex={0} data-reveal="analog" data-node-id="4211:136">
        <Image4 />
      </div>
      <div className="absolute h-[3119px] left-[652px] rounded-[30px] top-[160px] w-[264px]" data-name="Analog 3" tabIndex={0} data-reveal="analog" data-node-id="4211:155">
        <Image5 />
      </div>
      <div className="absolute h-[3119px] right-[76px] rounded-[30px] top-[160px] w-[264px]" data-name="Analog 4" tabIndex={0} data-reveal="analog" data-node-id="4211:164">
        <Image6 />
      </div>
      <RefComp3 className="absolute bottom-[115px] h-[262px] left-[76px] rounded-[30px] w-[264px]" />
      <RefComp2 className="absolute bottom-[115px] h-[262px] left-[362px] rounded-[30px] w-[264px]" />
      <RefComp1 className="absolute bottom-[115px] h-[262px] left-[651px] rounded-[30px] w-[264px]" />
      <RefComp className="absolute bottom-[115px] h-[262px] left-[937px] rounded-[30px] w-[264px]" />
    </div>
  );
}

function Text8() {
  return (
    <div className="-translate-y-1/2 absolute h-[458px] left-0 right-0 top-1/2" data-name="Text" data-node-id="4228:209">
      <div className="[word-break:break-word] absolute bottom-[337px] font-['Montserrat:Regular',sans-serif] font-normal h-[425px] leading-[0] left-[76px] text-[#6f6f6f] text-[18px] tracking-[-0.09px] translate-y-full w-[456px] whitespace-pre-wrap" data-node-id="4228:211">
        <p className="leading-[1.4] mb-0">{`Бытовая переработка как практика сложилась `}</p>
        <p className="leading-[1.4] mb-0">{`в условиях ресурсной нехватки. В 1940-е годы британская кампания «Make Do and Mend» `}</p>
        <p className="leading-[1.4] mb-0">{`и голландские «юбки освобождения» (лоскутные юбки из обрезков ткани) превратили переработку в гражданский долг `}</p>
        <p className="leading-[1.4] mb-0">{`и творческую необходимость. Послевоенный DIY-бум (1950–1960-е) с телепередачами Барри Бакнелла, журналами и первыми магазинами товаров для дома демократизировал ремонт `}</p>
        <p className="leading-[1.4] mb-0">{`и модификацию вещей. `}</p>
        <p className="leading-[1.4]">В 1970–1990-е годы нефтяной кризис и рост экосознания привели к появлению термина «upcycling» (1994, Рейнер Пильц) как альтернативы деградационному даунсайклингу, а субкультуры закрепили практику бытовой переработки.</p>
      </div>
      <div className="absolute h-[297px] right-[287px] top-[-7px] w-[288px]" data-name="image 13" data-node-id="4228:212">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage13} />
      </div>
    </div>
  );
}

function Component10() {
  return (
    <div className="bg-white h-[822px] overflow-clip relative shrink-0 w-full" data-name="Обзор подхода_2" id="domestic" data-node-id="4228:208">
      <Text8 />
      <p className="[word-break:break-word] absolute font-['Montserrat:Regular',sans-serif] font-normal leading-[0.9] left-[76px] text-[#4a66ac] text-[60px] top-[86px] tracking-[-1.8px] w-[491px]" data-node-id="4228:213">
        Domestic recycling как культура
      </p>
      <div className="absolute h-[576px] left-[652px] pointer-events-none rounded-[30px] top-[135px] w-[552px]" data-name="Airbrush-IMAGE-ENHANCER-1777905914220-177790591422-edited-free (carve.photos) 1" data-node-id="4228:214">
        <div className="absolute inset-0 overflow-hidden rounded-[30px]">
          <img alt="" className="absolute h-[104.46%] left-[-1.27%] max-w-none top-[-1.22%] w-[102.1%]" src={imgAirbrushImageEnhancer1777905914220177790591422EditedFreeCarvePhotos2} />
        </div>
        <div aria-hidden className="absolute border border-[#4a66ac73] border-solid inset-0 rounded-[30px]" />
      </div>
    </div>
  );
}

function Text9() {
  return (
    <div className="[word-break:break-word] absolute content-stretch flex flex-col font-['Montserrat:Regular',sans-serif] font-normal gap-[20px] inset-[39px_0_54px_0] items-start" data-name="Text 1" data-node-id="4228:226">
      <p className="leading-[1.05] relative shrink-0 text-[25px] text-black tracking-[-1px] w-full" data-node-id="4228:227">
        Синтез с технологиями
      </p>
      <div className="leading-[0] relative shrink-0 text-[#6f6f6f] text-[18px] tracking-[-0.09px] w-full whitespace-pre-wrap" data-node-id="4228:228">
        <p className="leading-[1.4] mb-0">{`Старые упаковки превращаются `}</p>
        <p className="leading-[1.4] mb-0">{`в дизайнерские объекты с помощью 3D‑печати и AI, а не только ножниц `}</p>
        <p className="leading-[1.4]">и клея</p>
      </div>
    </div>
  );
}

function IconLockup4() {
  return (
    <section aria-label="Area product benefit 1 of 4" className="absolute block border-[#93a6d6] border-solid border-t bottom-[2px] left-0 rounded-[30px] top-px w-[357px]" data-name="Icon lockup 1" data-node-id="4228:225">
      <Text9 />
    </section>
  );
}

function Text10() {
  return (
    <div className="[word-break:break-word] absolute content-stretch flex flex-col font-['Montserrat:Regular',sans-serif] font-normal gap-[20px] items-start left-0 right-0 top-[38px]" data-name="Text 2" data-node-id="4228:230">
      <p className="leading-[1.05] relative shrink-0 text-[25px] text-black tracking-[-1px] w-[328px]" data-node-id="4228:231">
        Эстетика
      </p>
      <div className="leading-[0] min-w-full relative shrink-0 text-[#6f6f6f] text-[18px] tracking-[-0.09px] w-[min-content] whitespace-pre-wrap" data-node-id="4228:232">
        <p className="leading-[1.4] mb-0">{`Отходы не маскируют, `}</p>
        <p className="leading-[1.4]">{`а   подчёркивают их происхождение, превращая в скульптурные арт‑объекты и внедряя в интерьер`}</p>
      </div>
    </div>
  );
}

function IconLockup5() {
  return (
    <section aria-label="Area product benefit 2 of 4" className="-translate-x-1/2 absolute block border-[#93a6d6] border-solid border-t bottom-[19px] left-1/2 rounded-[30px] top-px w-[360px]" data-name="Icon lockup 2" data-node-id="4228:229">
      <Text10 />
    </section>
  );
}

function Text11() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Montserrat:Regular',sans-serif] font-normal gap-[15px] h-[167px] items-start relative shrink-0 w-[359px]" data-name="Text 3" data-node-id="4228:234">
      <p className="leading-[1.05] relative shrink-0 text-[25px] text-black tracking-[-1px] w-[328px]" data-node-id="4228:235">
        Крафт и локальность
      </p>
      <p className="h-[130px] leading-[1.4] min-w-full relative shrink-0 text-[#6f6f6f] text-[18px] tracking-[-0.09px] w-[min-content]" data-node-id="4228:236">
        Каждая вещь становится уникальной за счёт сочетания найденных материалов с ремесленными техниками и местной культурой
      </p>
    </div>
  );
}

function IconLockup6() {
  return (
    <section aria-label="Area product benefit 3 of 4" className="absolute bottom-[3px] content-stretch flex flex-col items-start min-w-[265px] pr-[40px] py-[40px] right-0 rounded-[30px] top-0 w-[359px]" data-name="Icon lockup 3" data-node-id="4228:233">
      <div aria-hidden className="absolute border-[#93a6d6] border-solid border-t inset-0 pointer-events-none rounded-[30px]" />
      <Text11 />
    </section>
  );
}

function Frame2147236716() {
  return (
    <div className="absolute bottom-[46px] h-[267px] left-[4px] right-0" data-node-id="4228:224">
      <IconLockup4 />
      <IconLockup5 />
      <IconLockup6 />
    </div>
  );
}

function IconsModule1() {
  return (
    <div className="-translate-x-1/2 absolute h-[484px] left-1/2 top-[31px] w-[1128px]" data-name="Icons module" data-node-id="4228:223">
      <Frame2147236716 />
    </div>
  );
}

function Component11() {
  return (
    <div className="bg-white h-[546px] overflow-clip relative shrink-0 w-full" data-name="СоврТенденции_ЭкоПодход" data-node-id="4228:222">
      <IconsModule1 />
      <p className="[word-break:break-word] absolute font-['Montserrat:Regular',sans-serif] font-normal leading-[0.9] left-[76px] text-[#4a66ac] text-[60px] top-[41px] tracking-[-1.8px] w-[471px]" data-node-id="4228:237">
        Современные тенденции
      </p>
    </div>
  );
}

function Component12() {
  return (
    <div className="bg-white h-[822px] overflow-clip relative shrink-0 w-full" data-name="Проекты" data-node-id="4228:254">
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] right-[531px] text-[#4a66ac] text-[60px] top-[135px] tracking-[-1.8px] translate-x-full w-[422px]" data-node-id="4228:255">
        <h4 className="block leading-[0.9]">Примеры проектов</h4>
      </div>
      <div className="[word-break:break-word] absolute bottom-[380.5px] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal h-[507px] justify-center leading-[0] right-[532px] text-[#0000008c] text-[18px] tracking-[-0.09px] translate-x-full translate-y-1/2 w-[384px] whitespace-pre-wrap" data-node-id="4228:256">
        <p className="leading-[1.4] mb-0">Проекты бытовой переработки демонстрируют минимальность деформаций и приобретение новой эстетики</p>
        <p className="leading-[1.4] mb-0">{`Упаковка телевизоров Samsung (дизайн Jonathan Whang, Sungdo Son, Daehee Yoon) — пример брендового апсайклинга, где коробка превращается в предмет интерьера. `}</p>
        <p className="leading-[1.4] mb-0">{`Проект «ПЕРЕПАКЕТ» работает `}</p>
        <p className="leading-[1.4] mb-0">{`с полиэтиленовыми пакетами. `}</p>
        <p className="leading-[1.4] mb-0">{`Honeywell и детали пылесосов Dyson перерабатываются в проекте Hang Lung Bank restyle2050 x zonezone. `}</p>
        <p className="leading-[1.4]">Студия Lucirmás (Лючиа Бруни) создаёт объекты быта из стеклянной тары: стаканы, подсвечники, подносы для еды.</p>
      </div>
      <Ref12 className="absolute h-[264px] left-[76px] top-[135px] w-[265px]" />
      <Ref11 className="absolute h-[264px] left-[362px] top-[135px] w-[260px]" />
      <Ref10 className="absolute h-[264px] left-[75px] top-[423px] w-[265px]" />
      <Ref9 className="absolute h-[264px] left-[359px] top-[423px] w-[265px]" />
    </div>
  );
}

function Title1() {
  return (
    <div className="[word-break:break-word] absolute content-stretch flex flex-col font-['Montserrat:Regular',sans-serif] font-normal gap-[40px] items-start left-[46px] pr-[80px] right-[2px] top-[13px]" data-name="Title" data-node-id="4228:307">
      <p className="leading-[0.9] min-w-full relative shrink-0 text-[#4a66ac] text-[60px] tracking-[-1.8px] w-[min-content]" data-node-id="4228:308">
        Целевая аудитория
      </p>
      <p className="leading-[1.4] relative shrink-0 text-[#6f6f6f] text-[18px] tracking-[-0.09px] w-[549px]" data-node-id="4228:309">
        Молодые люди 18–24 лет — поколение DIY-энтузиастов, которые превращают бытовые отходы в авторский декор, совмещая креативность, доступные инструменты и вдохновение из цифровой среды
      </p>
    </div>
  );
}

function ListItem5() {
  return (
    <section aria-label="Area value prop 1 of 4" className="relative rounded-[30px] shrink-0 w-full" data-name="List Item 1" data-node-id="4228:311">
      <div aria-hidden className="absolute border-[#93a6d6] border-solid border-t inset-0 pointer-events-none rounded-[30px]" />
      <div className="flex flex-row justify-center size-full">
        <div className="[word-break:break-word] content-stretch flex gap-[30px] items-start justify-center leading-[1.4] pl-[20px] pr-[80px] py-[20px] relative size-full text-[18px] tracking-[-0.09px]">
          <p className="font-['Montserrat:Bold',sans-serif] font-bold relative shrink-0 text-[#6f6f6f] whitespace-nowrap" data-node-id="4228:312">
            01
          </p>
          <p className="flex-[1_0_0] font-['Montserrat:Regular',sans-serif] font-normal min-w-px relative text-[#183170]" data-node-id="4228:313">
            Предпочитают создавать вещи своими руками, осваивают новые навыки через мастер-классы и онлайн-уроки.
          </p>
        </div>
      </div>
    </section>
  );
}

function ListItem6() {
  return (
    <section aria-label="Area value prop 2 of 4" className="relative rounded-[30px] shrink-0 w-full" data-name="List Item 2" data-node-id="4228:314">
      <div aria-hidden className="absolute border-[#93a6d6] border-solid border-t inset-0 pointer-events-none rounded-[30px]" />
      <div className="flex flex-row justify-center size-full">
        <div className="[word-break:break-word] content-stretch flex gap-[30px] items-start justify-center leading-[1.4] pl-[20px] pr-[80px] py-[20px] relative size-full text-[18px] tracking-[-0.09px]">
          <p className="font-['Montserrat:Bold',sans-serif] font-bold relative shrink-0 text-[#6f6f6f] whitespace-nowrap" data-node-id="4228:315">
            02
          </p>
          <p className="flex-[1_0_0] font-['Montserrat:Regular',sans-serif] font-normal min-w-px relative text-[#183170]" data-node-id="4228:316">
            Имеют возможность использовать домашние инструменты, находят бесплатные или дешёвые ресурсы (отходы семьи, Авито)
          </p>
        </div>
      </div>
    </section>
  );
}

function ListItem7() {
  return (
    <section aria-label="Area value prop 3 of 4" className="relative rounded-[30px] shrink-0 w-full" data-name="List Item 3" data-node-id="4228:317">
      <div aria-hidden className="absolute border-[#93a6d6] border-solid border-t inset-0 pointer-events-none rounded-[30px]" />
      <div className="flex flex-row justify-center size-full">
        <div className="[word-break:break-word] content-stretch flex gap-[30px] items-start justify-center leading-[1.4] pl-[20px] pr-[80px] py-[20px] relative size-full text-[18px] tracking-[-0.09px]">
          <p className="font-['Montserrat:Bold',sans-serif] font-bold relative shrink-0 text-[#6f6f6f] whitespace-nowrap" data-node-id="4228:318">
            03
          </p>
          <p className="flex-[1_0_0] font-['Montserrat:Regular',sans-serif] font-normal min-w-px relative text-[#183170]" data-node-id="4228:319">
            Готовы давать вещам вторую жизнь из интереса и любопытства на результат
          </p>
        </div>
      </div>
    </section>
  );
}

function ListItem8() {
  return (
    <section aria-label="Area value prop 4 of 4" className="relative rounded-[30px] shrink-0 w-full" data-name="List Item 4" data-node-id="4228:320">
      <div aria-hidden className="absolute border-[#93a6d6] border-solid border-t inset-0 pointer-events-none rounded-[30px]" />
      <div className="flex flex-row justify-center size-full">
        <div className="[word-break:break-word] content-stretch flex gap-[30px] items-start justify-center leading-[1.4] pl-[20px] pr-[80px] py-[20px] relative size-full text-[18px] tracking-[-0.09px]">
          <p className="font-['Montserrat:Bold',sans-serif] font-bold relative shrink-0 text-[#6f6f6f] whitespace-nowrap" data-node-id="4228:321">
            04
          </p>
          <p className="font-['Montserrat:Regular',sans-serif] font-normal relative shrink-0 text-[#183170] w-[404px]" data-node-id="4228:322">
            Смотрят блоги и шоу про флиппинг, хоумстейджинг, редизайн интерьеров, вдохновляются на переделку
          </p>
        </div>
      </div>
    </section>
  );
}

function List1() {
  return (
    <div className="absolute bottom-[24px] content-stretch flex flex-col h-[290px] items-start justify-center left-[46px] right-[2px]" data-name="List" data-node-id="4228:310">
      <ListItem5 />
      <ListItem6 />
      <ListItem7 />
      <ListItem8 />
    </div>
  );
}

function Text12() {
  return (
    <div className="flex-[1_0_0] h-[672px] min-w-px relative" data-name="Text" data-node-id="4228:306">
      <div aria-hidden className="absolute border-[#93a6d6] border-solid border-t inset-0 pointer-events-none" />
      <Title1 />
      <List1 />
    </div>
  );
}

function Image7() {
  return (
    <div className="h-[673px] relative rounded-[30px] shrink-0 w-[549px]" data-name="Image" data-node-id="4228:323">
      <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[30px]">
        <div className="absolute bg-[#0000000f] inset-0 rounded-[30px]" />
        <img
          alt="A render of three white cylindrical columns, against a warm creme background
"
          className="absolute max-w-none object-cover rounded-[30px] size-full"
          src={imgImage3}
        />
      </div>
    </div>
  );
}

function FeaturesCarousel1() {
  return (
    <section className="absolute content-stretch flex gap-[20px] inset-[39px_43px_39px_0] items-start pb-[93px] px-[33px]" data-name="Features carousel" data-node-id="4228:305">
      <Text12 />
      <Image7 />
    </section>
  );
}

function Component13() {
  return (
    <div className="bg-white h-[822px] overflow-clip relative shrink-0 w-full" data-name="ЦА_БЫТОВУХА" data-node-id="4228:304">
      <FeaturesCarousel1 />
    </div>
  );
}

function Frame2147236710() {
  return (
    <div className="content-stretch flex h-[125px] items-start relative shrink-0 w-full" data-node-id="4286:392">
      <p className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal leading-[1.05] opacity-70 relative shrink-0 text-[#183170] text-[25px] tracking-[-1px] w-[283px] whitespace-pre-wrap" data-node-id="4286:393">{`Вырезы в плафоне создают  рассеянные потоки теплого света`}</p>
    </div>
  );
}

function Frame6() {
  return (
    <div className="h-[192px] relative rounded-[30px] shrink-0 w-full" data-node-id="4286:391">
      <div aria-hidden className="absolute border border-[#4a66accc] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center pb-[36px] pl-[26px] pr-[28px] pt-[43px] relative size-full">
          <Frame2147236710 />
        </div>
      </div>
    </div>
  );
}

function Frame2147236711() {
  return (
    <div className="h-[82px] relative shrink-0 w-full" data-node-id="4286:395">
      <div className="content-stretch flex items-start pr-[26px] relative size-full">
        <div className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal leading-[0] opacity-70 relative shrink-0 text-[#183170] text-[25px] tracking-[-1px] w-[308px] whitespace-pre-wrap" data-node-id="4286:396">
          <p className="leading-[1.05] mb-0">{`Устойчивость обеспечивается гипсом внутри нижней части `}</p>
          <p className="leading-[1.05]">от банки</p>
        </div>
      </div>
    </div>
  );
}

function Frame7() {
  return (
    <div className="h-[192px] relative rounded-[30px] shrink-0 w-full" data-node-id="4286:394">
      <div aria-hidden className="absolute border border-[#4a66accc] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <div className="content-stretch flex flex-col items-start pb-[7px] pt-[33px] px-[26px] relative size-full">
        <Frame2147236711 />
      </div>
    </div>
  );
}

function Frame2147236712() {
  return (
    <div className="content-stretch flex h-[71px] items-start relative shrink-0 w-full" data-node-id="4286:398">
      <div className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal leading-[0] opacity-70 relative shrink-0 text-[#183170] text-[25px] tracking-[-1px] w-[279px] whitespace-pre-wrap" data-node-id="4286:399">
        <p className="leading-[1.05] mb-0">{`Красный гибкий провод позволяет менять угол освещения `}</p>
        <p className="leading-[1.05]">и создавать желаемый изгиб лампы</p>
      </div>
    </div>
  );
}

function Frame8() {
  return (
    <div className="h-[192px] relative rounded-[30px] shrink-0 w-full" data-node-id="4286:397">
      <div aria-hidden className="absolute border border-[#4a66accc] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <div className="content-stretch flex flex-col items-start pb-[73px] pt-[21px] px-[26px] relative size-full">
        <Frame2147236712 />
      </div>
    </div>
  );
}

function Frame2147236718() {
  return (
    <div className="absolute bottom-[85px] content-stretch flex flex-col gap-[30px] items-start justify-center right-[180px] top-[67px] w-[352px]" data-node-id="4286:390">
      <Frame6 />
      <Frame7 />
      <Frame8 />
    </div>
  );
}

function Frame2147236742() {
  return (
    <div className="h-[371px] relative shrink-0 w-full" data-node-id="4286:402">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center pb-[12px] pt-[48px] px-[12px] relative size-full">
          <div className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal h-[293px] leading-[0] relative shrink-0 text-[#183170] text-[30px] tracking-[-1.2px] w-full whitespace-pre-wrap" data-node-id="4286:403">
            <p className="leading-[1.05] mb-0">{`Креативная лампа `}</p>
            <p className="leading-[1.05] mb-0">{`из жестяной банки `}</p>
            <p className="leading-[1.05] mb-0">{`от детского питания. `}</p>
            <p className="leading-[1.05]">Плафон и основание соединяются гибким жестким проводом красного цвета, обмотанным вокруг отреза трубы и основания</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame2147236741() {
  return (
    <div className="absolute bottom-[120px] content-stretch flex flex-col items-start left-[190px] rounded-[30px] w-[418px]" data-node-id="4286:401">
      <div aria-hidden className="absolute border-[#4a66ac40] border-b-4 border-solid border-t-4 inset-[-2px_0] pointer-events-none rounded-[30px]" />
      <Frame2147236742 />
    </div>
  );
}

function Component14() {
  return (
    <div className="bg-white h-[802px] overflow-clip relative shrink-0 w-[1280px]" data-name="КОНЦЕПЦИЯ_АРТРЕС" data-node-id="4286:389">
      <Frame2147236718 />
      <div className="absolute bg-[#4a66ac1a] bottom-[85px] h-[442px] left-[172px] rounded-[30px] w-[454px]" data-node-id="4286:400" />
      <Frame2147236741 />
      <div className="[word-break:break-word] absolute font-['Montserrat:Regular',sans-serif] font-normal h-[76px] leading-[0] left-[172px] text-[#4a66ac] text-[80px] top-[157px] tracking-[-2.4px] w-[545px]" data-node-id="4286:487">
        <p className="leading-[0.9] mb-0">Концепция</p>
        <p className="leading-[0.9]">​</p>
      </div>
    </div>
  );
}

function Frame2147236720() {
  return (
    <div className="absolute content-stretch flex gap-[22px] items-center left-[76px] top-[159px] w-[1126px]" data-node-id="4228:399">
      <Ref8 className="h-[264px] relative shrink-0 w-[265px]" />
      <Ref7 className="h-[264px] relative shrink-0 w-[265px]" />
      <Ref6 className="h-[264px] relative shrink-0 w-[265px]" />
      <Ref5 className="h-[264px] relative shrink-0 w-[253px]" />
    </div>
  );
}

function ListItem9() {
  return (
    <section aria-label="Area value prop 1 of 4" className="h-[95px] relative rounded-[30px] shrink-0 w-full" data-name="List Item 1" data-node-id="4228:407">
      <div aria-hidden className="absolute border-[#93a6d6] border-solid border-t inset-0 pointer-events-none rounded-[30px]" />
      <div className="flex flex-row justify-center size-full">
        <div className="[word-break:break-word] content-stretch flex gap-[20px] items-start justify-center pl-[20px] pr-[47px] py-[20px] relative size-full text-[18px] tracking-[-0.09px]">
          <p className="font-['Montserrat:Bold',sans-serif] font-bold leading-[1.4] relative shrink-0 text-[#6f6f6f] whitespace-nowrap" data-node-id="4228:408">
            01
          </p>
          <div className="flex-[1_0_0] font-['Montserrat:Regular',sans-serif] font-normal leading-[0] min-w-px relative text-[#183170] whitespace-pre-wrap" data-node-id="4228:409">
            <p className="leading-[1.4] mb-0">{`LED-лампочка с цоколем E27, теплый свет (2700–3000K) `}</p>
            <p className="leading-[1.4]">​</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ListItem10() {
  return (
    <section aria-label="Area value prop 2 of 4" className="relative rounded-[30px] shrink-0 w-full" data-name="List Item 2" data-node-id="4228:410">
      <div aria-hidden className="absolute border-[#93a6d6] border-solid border-t inset-0 pointer-events-none rounded-[30px]" />
      <div className="flex flex-row justify-center size-full">
        <div className="[word-break:break-word] content-stretch flex gap-[30px] items-start justify-center leading-[1.4] pl-[20px] pr-[47px] py-[20px] relative size-full text-[18px] tracking-[-0.09px]">
          <p className="font-['Montserrat:Bold',sans-serif] font-bold relative shrink-0 text-[#6f6f6f] whitespace-nowrap" data-node-id="4228:411">
            02
          </p>
          <p className="flex-[1_0_0] font-['Montserrat:Regular',sans-serif] font-normal min-w-px relative text-[#183170]" data-node-id="4228:412">
            Гибкий держатель для светильника «гусиная шея»
          </p>
        </div>
      </div>
    </section>
  );
}

function ListItem11() {
  return (
    <section aria-label="Area value prop 2 of 4" className="relative rounded-[30px] shrink-0 w-full" data-name="List Item 3" data-node-id="4228:413">
      <div aria-hidden className="absolute border-[#93a6d6] border-solid border-t inset-0 pointer-events-none rounded-[30px]" />
      <div className="flex flex-row justify-center size-full">
        <div className="[word-break:break-word] content-stretch flex gap-[30px] items-start justify-center pl-[20px] pr-[47px] py-[20px] relative size-full text-[18px] tracking-[-0.09px]">
          <p className="font-['Montserrat:Bold',sans-serif] font-bold leading-[1.4] relative shrink-0 text-[#6f6f6f] whitespace-nowrap" data-node-id="4228:414">
            03
          </p>
          <div className="flex-[1_0_0] font-['Montserrat:Regular',sans-serif] font-normal leading-[0] min-w-px relative text-[#183170] whitespace-pre-wrap" data-node-id="4228:415">
            <p className="leading-[1.4] mb-0">{` Отрывные язычки из-под жестяных банок газировок `}</p>
            <p className="leading-[1.4]">{`для декора `}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function List2() {
  return (
    <div className="absolute bottom-[52px] content-stretch flex flex-col items-start justify-center left-[78px] w-[550px]" data-name="List" data-node-id="4228:406">
      <ListItem9 />
      <ListItem10 />
      <ListItem11 />
    </div>
  );
}

function ListItem12() {
  return (
    <section aria-label="Area value prop 1 of 4" className="h-[95px] relative rounded-[30px] shrink-0 w-full" data-name="List Item 1" data-node-id="4228:417">
      <div aria-hidden className="absolute border-[#93a6d6] border-solid border-t inset-0 pointer-events-none rounded-[30px]" />
      <div className="flex flex-row justify-center size-full">
        <div className="[word-break:break-word] content-stretch flex gap-[30px] items-start justify-center pr-[100px] py-[20px] relative size-full text-[18px] tracking-[-0.09px]">
          <p className="font-['Montserrat:Bold',sans-serif] font-bold leading-[1.4] relative shrink-0 text-[#6f6f6f] whitespace-nowrap" data-node-id="4228:418">
            04
          </p>
          <div className="font-['Montserrat:Regular',sans-serif] font-normal leading-[0] relative shrink-0 text-[#183170] w-[359px] whitespace-pre-wrap" data-node-id="4228:419">
            <p className="leading-[1.4] mb-0">{`Дрель для отверстий под крепление ножки и декоративных вырезов `}</p>
            <p className="leading-[1.4] mb-0">​</p>
            <p className="leading-[1.4]">​</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ListItem13() {
  return (
    <section aria-label="Area value prop 2 of 4" className="h-[120px] relative rounded-[30px] shrink-0 w-full" data-name="List Item 2" data-node-id="4228:420">
      <div aria-hidden className="absolute border-[#93a6d6] border-solid border-t inset-0 pointer-events-none rounded-[30px]" />
      <div className="flex flex-row justify-center size-full">
        <div className="[word-break:break-word] content-stretch flex gap-[30px] items-start justify-center pl-[20px] pr-[47px] pt-[20px] relative size-full text-[18px] tracking-[-0.09px]">
          <p className="font-['Montserrat:Bold',sans-serif] font-bold leading-[1.4] relative shrink-0 text-[#6f6f6f] whitespace-nowrap" data-node-id="4228:421">
            05
          </p>
          <div className="flex-[1_0_0] font-['Montserrat:Regular',sans-serif] font-normal leading-[0] min-w-px relative text-[#183170] whitespace-pre-wrap" data-node-id="4228:422">
            <p className="leading-[1.4] mb-0">{`Ножницы по металлу для резки банки. Подходят для жести толщиной до 0,7–1 мм `}</p>
            <p className="leading-[1.4]">​</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ListItem14() {
  return (
    <section aria-label="Area value prop 2 of 4" className="relative rounded-[30px] shrink-0 w-full" data-name="List Item 3" data-node-id="4228:423">
      <div aria-hidden className="absolute border-[#93a6d6] border-solid border-t inset-0 pointer-events-none rounded-[30px]" />
      <div className="flex flex-row justify-center size-full">
        <div className="[word-break:break-word] content-stretch flex gap-[30px] items-start justify-center leading-[1.4] pl-[20px] pr-[47px] py-[20px] relative size-full text-[18px] tracking-[-0.09px]">
          <p className="font-['Montserrat:Bold',sans-serif] font-bold relative shrink-0 text-[#6f6f6f] whitespace-nowrap" data-node-id="4228:424">
            06
          </p>
          <p className="flex-[1_0_0] font-['Montserrat:Regular',sans-serif] font-normal min-w-px relative text-[#183170]" data-node-id="4228:425">
            Гипс в качестве утяжелителя внутрь подставки
          </p>
        </div>
      </div>
    </section>
  );
}

function List3() {
  return (
    <div className="absolute bottom-[47px] content-stretch flex flex-col items-start justify-center right-[77px] w-[551px]" data-name="List" data-node-id="4228:416">
      <ListItem12 />
      <ListItem13 />
      <ListItem14 />
    </div>
  );
}

function Component15() {
  return (
    <div className="bg-white h-[919px] overflow-clip relative shrink-0 w-full" data-name="Аналоги_Эко" data-node-id="4228:396">
      <p className="[word-break:break-word] absolute font-['Montserrat:Regular',sans-serif] font-normal leading-[0.9] left-[74px] text-[#4a66ac] text-[60px] top-[81px] tracking-[-1.8px] w-[362px]" data-node-id="4228:397">
        Референсы
      </p>
      <div className="[word-break:break-word] absolute font-['Montserrat:Regular',sans-serif] font-normal leading-[0] left-[75px] text-[#4a66ac] text-[40px] top-[462px] tracking-[-1.6px] w-[585px] whitespace-pre-wrap" data-node-id="4228:398">
        <p className="leading-[1.05] mb-0">{`Материалы `}</p>
        <p className="leading-[1.05]">и комплектующие</p>
      </div>
      <Frame2147236720 />
      <List2 />
      <List3 />
    </div>
  );
}

function Text13() {
  return (
    <div className="-translate-y-1/2 absolute h-[458px] left-0 right-0 top-1/2" data-name="Text" data-node-id="4240:272">
      <div className="[word-break:break-word] absolute bottom-[337px] font-['Montserrat:Regular',sans-serif] font-normal h-[425px] leading-[0] left-[76px] text-[#6f6f6f] text-[18px] tracking-[-0.09px] translate-y-full w-[456px] whitespace-pre-wrap" data-node-id="4240:274">
        <p className="leading-[1.4] mb-0">{`Художественная переработка берёт начало `}</p>
        <p className="leading-[1.4] mb-0">{`в дадаизме 1910–1930-х годов.  Марсель Дюшан `}</p>
        <p className="leading-[1.4] mb-0">{`с ready-made («Фонтан», 1917) превратил фабричные изделия в искусство, бросив вызов традиционным ценностям. Курт Швиттерс создавал инсталляции Merzbau из мусора, а `}</p>
        <p className="leading-[1.4] mb-0">{`в 1950–70-х Arte Povera и нео-дадаизм (Раушенберг, Тэнгли) закрепили идею: отходы - полноправный художественный материал. `}</p>
        <p className="leading-[1.4]">{`В 1980–90-х панк-дизайн (Том Диксон, Рон Арад), радикальный дизайн (Memphis) и голландское Droog Design добавили иронию, критику масс-маркета и метафоричность, превратив переработку в осознанный дизайнерский метод. `}</p>
      </div>
      <div className="absolute h-[297px] right-[287px] top-[-7px] w-[288px]" data-name="image 13" data-node-id="4240:275">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage13} />
      </div>
    </div>
  );
}

function Component16() {
  return (
    <div className="bg-white h-[822px] overflow-clip relative shrink-0 w-full" data-name="Обзор подхода_3" id="art" data-node-id="4240:271">
      <Text13 />
      <p className="[word-break:break-word] absolute font-['Montserrat:Regular',sans-serif] font-normal leading-[0.9] left-[76px] text-[#4a66ac] text-[60px] top-[86px] tracking-[-1.8px] w-[491px]" data-node-id="4240:276">
        Art-recycling как провокация
      </p>
      <div className="absolute h-[576px] left-[652px] pointer-events-none rounded-[30px] top-[135px] w-[552px]" data-name="Airbrush-IMAGE-ENHANCER-1777905914220-177790591422-edited-free (carve.photos) 1" data-node-id="4240:277">
        <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[30px] size-full" src={imgAirbrushImageEnhancer1777905914220177790591422EditedFreeCarvePhotos3} />
        <div aria-hidden className="absolute border border-[#4a66ac73] border-solid inset-0 rounded-[30px]" />
      </div>
    </div>
  );
}

function Text14() {
  return (
    <div className="[word-break:break-word] absolute content-stretch flex flex-col font-['Montserrat:Regular',sans-serif] font-normal gap-[20px] inset-[39px_0_54px_0] items-start" data-name="Text 1" data-node-id="4240:289">
      <p className="leading-[1.05] relative shrink-0 text-[25px] text-black tracking-[-1px] w-full" data-node-id="4240:290">
        Арт-дизайн-гибрид
      </p>
      <div className="leading-[0] relative shrink-0 text-[#6f6f6f] text-[18px] tracking-[-0.09px] w-full whitespace-pre-wrap" data-node-id="4240:291">
        <p className="leading-[1.4] mb-0">{`Стирание границ между функциональным объектом `}</p>
        <p className="leading-[1.4]">и художественной инсталляцией, где главным становится концептуальное высказывание, а не утилитарность</p>
      </div>
    </div>
  );
}

function IconLockup7() {
  return (
    <section aria-label="Area product benefit 1 of 4" className="absolute block border-[#93a6d6] border-solid border-t bottom-[2px] left-0 rounded-[30px] top-px w-[357px]" data-name="Icon lockup 1" data-node-id="4240:288">
      <Text14 />
    </section>
  );
}

function Text15() {
  return (
    <div className="[word-break:break-word] absolute content-stretch flex flex-col font-['Montserrat:Regular',sans-serif] font-normal gap-[20px] items-start left-0 right-0 top-[38px]" data-name="Text 2" data-node-id="4240:293">
      <p className="leading-[1.05] relative shrink-0 text-[25px] text-black tracking-[-1px] w-[328px]" data-node-id="4240:294">
        Критика через эстетику
      </p>
      <p className="leading-[1.4] min-w-full relative shrink-0 text-[#6f6f6f] text-[18px] tracking-[-0.09px] w-[min-content]" data-node-id="4240:295">
        Использование реального мусора для обнажения проблемы перепроизводства и одноразовости, часто с ироничным подтекстом
      </p>
    </div>
  );
}

function IconLockup8() {
  return (
    <section aria-label="Area product benefit 2 of 4" className="-translate-x-1/2 absolute block border-[#93a6d6] border-solid border-t bottom-[19px] left-1/2 rounded-[30px] top-px w-[360px]" data-name="Icon lockup 2" data-node-id="4240:292">
      <Text15 />
    </section>
  );
}

function Text16() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Montserrat:Regular',sans-serif] font-normal gap-[15px] h-[167px] items-start relative shrink-0 w-[359px]" data-name="Text 3" data-node-id="4240:297">
      <p className="leading-[1.05] relative shrink-0 text-[25px] text-black tracking-[-1px] w-[328px]" data-node-id="4240:298">
        Дисфункция
      </p>
      <p className="h-[130px] leading-[1.4] min-w-full relative shrink-0 text-[#6f6f6f] text-[18px] tracking-[-0.09px] w-[min-content]" data-node-id="4240:299">
        Намеренное создание неудобных, абсурдных или «сломанных» объектов, которые провоцируют зрителя переосмыслить отношения между человеком и вещью
      </p>
    </div>
  );
}

function IconLockup9() {
  return (
    <section aria-label="Area product benefit 3 of 4" className="absolute bottom-[3px] content-stretch flex flex-col items-start min-w-[265px] pr-[40px] py-[40px] right-0 rounded-[30px] top-0 w-[359px]" data-name="Icon lockup 3" data-node-id="4240:296">
      <div aria-hidden className="absolute border-[#93a6d6] border-solid border-t inset-0 pointer-events-none rounded-[30px]" />
      <Text16 />
    </section>
  );
}

function Frame2147236719() {
  return (
    <div className="absolute bottom-[46px] h-[267px] left-[4px] right-0" data-node-id="4240:287">
      <IconLockup7 />
      <IconLockup8 />
      <IconLockup9 />
    </div>
  );
}

function IconsModule2() {
  return (
    <div className="-translate-x-1/2 absolute h-[484px] left-1/2 top-[31px] w-[1128px]" data-name="Icons module" data-node-id="4240:286">
      <Frame2147236719 />
    </div>
  );
}

function Component17() {
  return (
    <div className="bg-white h-[546px] overflow-clip relative shrink-0 w-full" data-name="СоврТенденции_АРТРЕС" data-node-id="4240:285">
      <IconsModule2 />
      <p className="[word-break:break-word] absolute font-['Montserrat:Regular',sans-serif] font-normal leading-[0.9] left-[76px] text-[#4a66ac] text-[60px] top-[41px] tracking-[-1.8px] w-[471px]" data-node-id="4240:300">
        Современные тенденции
      </p>
    </div>
  );
}

function Color() {
  return (
    <div className="absolute content-stretch flex items-center left-[2px] opacity-0 rounded-[30px] top-0" data-name="COLOR" data-node-id="I4240:756;4240:658">
      <div className="relative rounded-[30px] shrink-0 size-[264px]" data-name="image 54" data-node-id="I4240:756;4240:678">
        <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[30px]">
          <img alt="" className="absolute h-[150.11%] left-0 max-w-none top-[-14.1%] w-full" src={imgImage54} />
        </div>
      </div>
    </div>
  );
}

function Bw() {
  return (
    <div className="absolute content-stretch flex items-center left-[2px] rounded-[30px] top-0" data-name="BW" data-node-id="I4240:756;4240:660">
      <div className="relative rounded-[30px] shrink-0 size-[264px]" data-name="image 54" data-node-id="I4240:756;4240:643">
        <img alt="" className="absolute inset-0 max-w-none object-bottom pointer-events-none rounded-[30px] size-full" src={imgImage55} />
      </div>
    </div>
  );
}

function Color1() {
  return (
    <div className="absolute content-stretch flex items-center left-[2px] opacity-0 rounded-[30px] top-0" data-name="COLOR" data-node-id="I4240:766;4240:683">
      <div className="relative rounded-[30px] shrink-0 size-[264px]" data-name="image 55" data-node-id="I4240:766;4240:703">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={imgImage61} />
      </div>
    </div>
  );
}

function Bw1() {
  return (
    <div className="absolute content-stretch flex items-center left-[2px] rounded-[30px] top-0" data-name="BW" data-node-id="I4240:766;4240:685">
      <div className="relative rounded-[30px] shrink-0 size-[264px]" data-name="image 55" data-node-id="I4240:766;4240:644">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={imgImage62} />
      </div>
    </div>
  );
}

function Row3() {
  return (
    <div className="content-stretch flex gap-[22px] items-center relative shrink-0 w-full" data-name="Row1" data-node-id="4242:324">
      <div className="h-[264px] relative shrink-0 w-[265px]" data-name="Ref" tabIndex={0} data-reveal="color" data-node-id="4240:756">
        <Color />
        <Bw />
      </div>
      <div className="h-[264px] relative shrink-0 w-[265px]" data-name="Ref" tabIndex={0} data-reveal="color" data-node-id="4240:766">
        <Color1 />
        <Bw1 />
      </div>
    </div>
  );
}

function Color2() {
  return (
    <div className="absolute content-stretch flex items-center left-[2px] opacity-0 rounded-[30px] top-0" data-name="COLOR" data-node-id="I4240:775;4240:708">
      <div className="relative rounded-[30px] shrink-0 size-[264px]" data-name="image 53" data-node-id="I4240:775;4240:728">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={imgImage53} />
      </div>
    </div>
  );
}

function Bw2() {
  return (
    <div className="absolute content-stretch flex items-center left-[2px] rounded-[30px] top-0" data-name="BW" data-node-id="I4240:775;4240:710">
      <div className="relative rounded-[30px] shrink-0 size-[264px]" data-name="image 53" data-node-id="I4240:775;4240:645">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30px] size-full" src={imgImage63} />
      </div>
    </div>
  );
}

function Row4() {
  return (
    <div className="content-stretch flex gap-[23px] items-center relative shrink-0 w-full" data-name="Row2" data-node-id="4242:326">
      <div className="h-[264px] relative shrink-0 w-[265px]" data-name="Ref" tabIndex={0} data-reveal="color" data-node-id="4240:775">
        <Color2 />
        <Bw2 />
      </div>
      <Ref4 className="h-[264px] relative shrink-0 w-[265px]" />
    </div>
  );
}

function Frame2147236726() {
  return (
    <div className="content-stretch flex flex-col gap-[23px] items-start relative shrink-0 w-[553px]" data-node-id="4242:328">
      <Row3 />
      <Row4 />
    </div>
  );
}

function Frame2147236727() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Montserrat:Regular',sans-serif] font-normal items-start leading-[0] relative shrink-0" data-node-id="4242:330">
      <div className="flex flex-col justify-center min-w-full relative shrink-0 text-[#4a66ac] text-[60px] tracking-[-1.8px] w-[min-content]" data-node-id="4240:318">
        <h4 className="block leading-[0.9]">Примеры проектов</h4>
      </div>
      <div className="flex flex-col h-[507px] justify-center relative shrink-0 text-[#0000008c] text-[18px] tracking-[-0.09px] w-[384px] whitespace-pre-wrap" data-node-id="4240:319">
        <p className="leading-[1.4] mb-0">Проекты представляют собой смесь абсурдного и остро-социального.</p>
        <p className="leading-[1.4] mb-0">{`Juyong Shim («Horn Series») — объекты из бытового мусора с органической эстетикой. `}</p>
        <p className="leading-[1.4] mb-0">{`Boris Maas («The Urge To Sit Dry») — абсурдное переосмысление сиденья. Nik Bentel (The Trolley Bag для Lidl) — тележка-сумка из магазинных тележек. Lim Wootek («Dip: The Memory of Objects») — фиксация формы старых вещей в жидкости. `}</p>
        <p className="leading-[1.4]">{`Ken Ehrlich (Dysfunctional Furniture) — мебель, которую нельзя использовать. Mijoda Dajomi (the Daughters of Rain headwear) — головные уборы из переработанных материалов. `}</p>
      </div>
    </div>
  );
}

function Component18() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="Проекты_АРТРЕС" data-node-id="4240:317">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[121px] items-center px-[75px] py-[81px] relative size-full">
          <Frame2147236726 />
          <Frame2147236727 />
        </div>
      </div>
    </div>
  );
}

function Frame2147236713() {
  return (
    <div className="content-stretch flex h-[125px] items-start relative shrink-0 w-full" data-node-id="4285:327">
      <div className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal leading-[0] opacity-70 relative shrink-0 text-[#183170] text-[25px] tracking-[-1px] w-[283px] whitespace-pre-wrap" data-node-id="4285:328">
        <p className="leading-[1.05] mb-0">{`Экран каждого телефона заменён `}</p>
        <p className="leading-[1.05]">на зеркальный осколок</p>
      </div>
    </div>
  );
}

function Frame9() {
  return (
    <div className="h-[192px] relative rounded-[30px] shrink-0 w-full" data-node-id="4285:326">
      <div aria-hidden className="absolute border border-[#4a66accc] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center pb-[36px] pl-[26px] pr-[28px] pt-[43px] relative size-full">
          <Frame2147236713 />
        </div>
      </div>
    </div>
  );
}

function Frame2147236714() {
  return (
    <div className="h-[82px] relative shrink-0 w-full" data-node-id="4285:330">
      <div className="content-stretch flex items-start pr-[26px] relative size-full">
        <div className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal leading-[0] opacity-70 relative shrink-0 text-[#183170] text-[25px] tracking-[-1px] w-[308px] whitespace-pre-wrap" data-node-id="4285:331">
          <p className="leading-[1.05] mb-0">{`Каждый телефон `}</p>
          <p className="leading-[1.05]">как символ отдельного голоса / лица</p>
        </div>
      </div>
    </div>
  );
}

function Frame10() {
  return (
    <div className="h-[192px] relative rounded-[30px] shrink-0 w-full" data-node-id="4285:329">
      <div aria-hidden className="absolute border border-[#4a66accc] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <div className="content-stretch flex flex-col items-start pb-[7px] pt-[57px] px-[26px] relative size-full">
        <Frame2147236714 />
      </div>
    </div>
  );
}

function Frame2147236722() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-h-px relative w-full" data-node-id="4285:333">
      <div className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal leading-[0] opacity-70 relative shrink-0 text-[#183170] text-[25px] tracking-[-1px] w-[279px] whitespace-pre-wrap" data-node-id="4285:334">
        <p className="leading-[1.05] mb-0">{`Контраст между розовой рамой `}</p>
        <p className="leading-[1.05]">и старыми смартфонами</p>
      </div>
    </div>
  );
}

function Frame11() {
  return (
    <div className="h-[192px] relative rounded-[30px] shrink-0 w-full" data-node-id="4285:332">
      <div aria-hidden className="absolute border border-[#4a66accc] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <div className="content-stretch flex flex-col items-start pb-[73px] pt-[48px] px-[26px] relative size-full">
        <Frame2147236722 />
      </div>
    </div>
  );
}

function Frame2147236721() {
  return (
    <div className="absolute bottom-[83px] content-stretch flex flex-col gap-[30px] items-start justify-center right-[180px] top-[83px] w-[352px]" data-node-id="4285:325">
      <Frame9 />
      <Frame10 />
      <Frame11 />
    </div>
  );
}

function Frame2147236744() {
  return (
    <div className="h-[371px] relative shrink-0 w-full" data-node-id="4285:337">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center pb-[12px] pt-[48px] px-[12px] relative size-full">
          <div className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal h-[293px] leading-[0] relative shrink-0 text-[#183170] text-[30px] tracking-[-1.2px] w-full whitespace-pre-wrap" data-node-id="4285:338">
            <p className="leading-[1.05] mb-0">{`Круглое зеркало `}</p>
            <p className="leading-[1.05] mb-0">{`в розовой раме, собранное из старых смартфонов с зеркалами вместо экранов. `}</p>
            <p className="leading-[1.05]">Метафора: вокруг оценивающие взгляды, ты начинаешь видеть себя глазами смотрящих</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame2147236743() {
  return (
    <div className="absolute bottom-[120px] content-stretch flex flex-col items-start left-[190px] rounded-[30px] w-[418px]" data-node-id="4285:336">
      <div aria-hidden className="absolute border-[#4a66ac40] border-b-4 border-solid border-t-4 inset-[-2px_0] pointer-events-none rounded-[30px]" />
      <Frame2147236744 />
    </div>
  );
}

function Component19() {
  return (
    <div className="bg-white h-[802px] overflow-clip relative shrink-0 w-[1280px]" data-name="КОНЦЕПЦИЯ_АРТРЕС" data-node-id="4285:324">
      <Frame2147236721 />
      <div className="absolute bg-[#4a66ac1a] bottom-[83px] h-[444px] left-[172px] rounded-[30px] w-[454px]" data-node-id="4285:335" />
      <Frame2147236743 />
      <div className="[word-break:break-word] absolute font-['Montserrat:Regular',sans-serif] font-normal h-[76px] leading-[0] left-[172px] text-[#4a66ac] text-[80px] top-[157px] tracking-[-2.4px] w-[545px]" data-node-id="4285:339">
        <p className="leading-[0.9] mb-0">Концепция</p>
        <p className="leading-[0.9]">​</p>
      </div>
    </div>
  );
}

function ListItem15() {
  return (
    <section aria-label="Area value prop 1 of 4" className="h-[95px] relative rounded-[30px] shrink-0 w-full" data-name="List Item 1" data-node-id="4240:388">
      <div aria-hidden className="absolute border-[#93a6d6] border-solid border-t inset-0 pointer-events-none rounded-[30px]" />
      <div className="flex flex-row justify-center size-full">
        <div className="[word-break:break-word] content-stretch flex gap-[20px] items-start justify-center leading-[1.4] pl-[20px] pr-[47px] py-[20px] relative size-full text-[18px] tracking-[-0.09px]">
          <p className="font-['Montserrat:Bold',sans-serif] font-bold relative shrink-0 text-[#6f6f6f] whitespace-nowrap" data-node-id="4240:389">
            01
          </p>
          <p className="flex-[1_0_0] font-['Montserrat:Regular',sans-serif] font-normal min-w-px relative text-[#183170]" data-node-id="4240:390">
            Рама деревянная (с фрезеровкой), металлическая (грубая сварка)
          </p>
        </div>
      </div>
    </section>
  );
}

function ListItem16() {
  return (
    <section aria-label="Area value prop 2 of 4" className="relative rounded-[30px] shrink-0 w-full" data-name="List Item 2" data-node-id="4240:391">
      <div aria-hidden className="absolute border-[#93a6d6] border-solid border-t inset-0 pointer-events-none rounded-[30px]" />
      <div className="flex flex-row justify-center size-full">
        <div className="[word-break:break-word] content-stretch flex gap-[30px] items-start justify-center pl-[20px] pr-[47px] py-[20px] relative size-full text-[18px] tracking-[-0.09px]">
          <p className="font-['Montserrat:Bold',sans-serif] font-bold leading-[1.4] relative shrink-0 text-[#6f6f6f] whitespace-nowrap" data-node-id="4240:392">
            02
          </p>
          <div className="flex-[1_0_0] font-['Montserrat:Regular',sans-serif] font-normal leading-[0] min-w-px relative text-[#183170]" data-node-id="4240:393">
            <p className="leading-[1.4] mb-0">Кронштейн настенный</p>
            <p className="leading-[1.4]">​</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ListItem17() {
  return (
    <section aria-label="Area value prop 2 of 4" className="relative rounded-[30px] shrink-0 w-full" data-name="List Item 3" data-node-id="4240:394">
      <div aria-hidden className="absolute border-[#93a6d6] border-solid border-t inset-0 pointer-events-none rounded-[30px]" />
      <div className="flex flex-row justify-center size-full">
        <div className="[word-break:break-word] content-stretch flex gap-[30px] items-start justify-center leading-[1.4] pl-[20px] pr-[47px] py-[20px] relative size-full text-[18px] tracking-[-0.09px]">
          <p className="font-['Montserrat:Bold',sans-serif] font-bold relative shrink-0 text-[#6f6f6f] whitespace-nowrap" data-node-id="4240:395">
            03
          </p>
          <p className="flex-[1_0_0] font-['Montserrat:Regular',sans-serif] font-normal min-w-px relative text-[#183170]" data-node-id="4240:396">{`Смартфоны, вышедшие из строя, разные модели разных размеров `}</p>
        </div>
      </div>
    </section>
  );
}

function ListItem18() {
  return (
    <section aria-label="Area value prop 1 of 4" className="h-[95px] relative rounded-[30px] shrink-0 w-full" data-name="List Item 1" data-node-id="4240:398">
      <div aria-hidden className="absolute border-[#93a6d6] border-solid border-t inset-0 pointer-events-none rounded-[30px]" />
      <div className="flex flex-row justify-center size-full">
        <div className="[word-break:break-word] content-stretch flex gap-[27px] items-start justify-center pr-[94px] py-[20px] relative size-full text-[18px] tracking-[-0.09px]">
          <p className="font-['Montserrat:Bold',sans-serif] font-bold leading-[1.4] relative shrink-0 text-[#6f6f6f] whitespace-nowrap" data-node-id="4240:399">
            04
          </p>
          <div className="font-['Montserrat:Regular',sans-serif] font-normal leading-[0] relative shrink-0 text-[#183170] w-[359px] whitespace-pre-wrap" data-node-id="4240:400">
            <p className="leading-[1.4] mb-0">Зеркало или осколки зеркала</p>
            <p className="leading-[1.4] mb-0">​</p>
            <p className="leading-[1.4]">​</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function List5() {
  return (
    <div className="content-stretch flex flex-col h-[94px] items-start justify-center relative shrink-0 w-full" data-name="List" data-node-id="4240:397">
      <ListItem18 />
    </div>
  );
}

function List4() {
  return (
    <div className="absolute bottom-[48px] content-stretch flex flex-col items-start justify-center right-[79px] w-[549px]" data-name="List" data-node-id="4240:387">
      <ListItem15 />
      <ListItem16 />
      <ListItem17 />
      <List5 />
    </div>
  );
}

function Component20() {
  return (
    <div className="bg-white h-[919px] overflow-clip relative shrink-0 w-full" data-name="Аналоги_АРТРЕС" data-node-id="4240:384">
      <p className="[word-break:break-word] absolute font-['Montserrat:Regular',sans-serif] font-normal leading-[0.9] left-[74px] text-[#4a66ac] text-[60px] top-[81px] tracking-[-1.8px] w-[362px]" data-node-id="4240:385">
        Референсы
      </p>
      <div className="[word-break:break-word] absolute font-['Montserrat:Regular',sans-serif] font-normal leading-[0] left-[77px] text-[#4a66ac] text-[60px] top-[604px] tracking-[-1.8px] w-[585px] whitespace-pre-wrap" data-node-id="4240:386">
        <p className="leading-[0.9] mb-0">{`Материалы `}</p>
        <p className="leading-[0.9]">и комплектующие</p>
      </div>
      <List4 />
      <Ref3 className="absolute h-[264px] left-[74px] top-[183px] w-[265px]" />
      <Ref2 className="absolute h-[264px] left-[363px] top-[183px] w-[265px]" />
      <Ref1 className="absolute h-[264px] left-[651px] top-[182px] w-[265px]" />
      <Ref className="absolute h-[264px] left-[933px] top-[183px] w-[265px]" />
    </div>
  );
}

function NavItems1() {
  return (
    <div className="[word-break:break-word] content-stretch cursor-pointer flex font-['Montserrat:Bold',sans-serif] font-bold gap-[27px] items-center leading-[0] relative shrink-0 text-[14px] text-black text-center tracking-[-0.35px] whitespace-nowrap" data-name="Nav Items" data-node-id="4240:573">
      <Anchor to="eco" nodeId="4240:574">Эко-Подход</Anchor>
      <Anchor to="domestic" nodeId="4240:575">Domestic recycling</Anchor>
      <Anchor to="art" nodeId="4240:576">Art recycling</Anchor>
    </div>
  );
}

function Links() {
  return (
    <div className="content-stretch flex h-[40px] items-center justify-between relative shrink-0 w-full" data-name="Links" data-node-id="4240:572">
      <NavItems1 />
    </div>
  );
}

function Text17() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] font-['Roboto_Mono:Regular',sans-serif] font-normal gap-[16px] items-center leading-[0] min-w-px relative text-[#485c11] text-[12px] tracking-[-0.12px] whitespace-nowrap" data-name="Text" data-node-id="4240:579">
      <div className="flex flex-col justify-center relative shrink-0" data-node-id="4240:580">
        <p className="leading-[1.4]">© vaansher.</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0" data-node-id="4240:581">
        <p className="leading-[1.4]">2026</p>
      </div>
    </div>
  );
}

function Credits() {
  return (
    <div className="content-stretch flex gap-[40px] items-end relative shrink-0 w-full" data-name="Credits" data-node-id="4240:577">
      <div aria-label="Company logo" className="relative shrink-0" data-name="Logo" data-node-id="4240:578">
        <div className="flex flex-row items-end size-full">
          <div className="content-stretch flex items-end relative size-full">
            <div className="h-[70px] relative shrink-0 w-[31.751px]" data-name="Union" data-node-id="I4240:578;2248:5663">
              <svg className="absolute block inset-0 size-full" fill="none" height="70" preserveAspectRatio="none" viewBox="0 0 31.751 70" width="31.751">
                <path d="M22.3379 21.5869L31.751 32.6748L27.9258 35.9121L22.3379 29.3125V45H24.8379V70H19.8379V45H17.3379V15H22.3379V21.5869ZM12.4248 44.999L7.83789 69.999H2.75L7.33789 44.999H12.4248ZM4.6748 35.8877L0 34.1123L7.22461 15H12.5752L4.6748 35.8877ZM17.3389 9.9502H12.3389V0H17.3389V9.9502Z" fill="#4A66AC" id="Union" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Text17 />
      <div className="[word-break:break-word] flex flex-col font-['Roboto_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#485c11] text-[12px] tracking-[-0.12px] whitespace-nowrap" data-node-id="4240:582">
        <p className="leading-[1.4]">All Rights Reserved</p>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="h-[250px] max-w-[1500px] relative shrink-0 w-full" data-name="Footer" data-node-id="4240:571">
      <div aria-hidden className="absolute border-[#93a6d6] border-solid border-t inset-0 pointer-events-none" />
      <div className="content-stretch flex flex-col gap-[80px] items-start max-w-[inherit] pb-[20px] pt-[40px] px-[74px] relative size-full">
        <Links />
        <Credits />
      </div>
    </footer>
  );
}

export default function Desktop() {
  const { width } = useActiveBreakpoint();
  const scale = Math.min(1, width / 1280);
  return (
    <>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[10000] focus:bg-white focus:p-3">Перейти к содержанию</a>
      <NavItems />
      <SiteMotion />
      <main id="main-content" tabIndex={-1} className="mx-auto w-full max-w-[1280px]">
    <div className="bg-white content-stretch flex w-[1280px] flex-col items-start relative" data-breakpoint="true" data-breakpoint-id="node-4198_225" data-height="16954" style={{ zoom: scale }} data-name="Desktop" data-node-id="4198:225" data-width="1280">
      <Navigation />
      <Header scale={scale} />
      <Component4 />
      <Component5 />
      <Component6 />
      <Component7 />
      <Component8 />
      <Component9 />
      <Component2 className="bg-white h-[822px] overflow-clip relative shrink-0 w-full" />
      <Component10 />
      <Component11 />
      <Component12 />
      <Component13 />
      <Component14 />
      <Component15 />
      <Component1 className="bg-white h-[822px] overflow-clip relative shrink-0 w-full" />
      <Component16 />
      <Component17 />
      <Component18 />
      <Component19 />
      <Component20 />
      <Component className="bg-white h-[822px] overflow-clip relative shrink-0 w-full" />
      <Footer />
    </div>
      </main>
    </>
  );
}
