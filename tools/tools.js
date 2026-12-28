/* 工具清单：改文字、加工具都在这里。
   online   = 能在网页直接用的（url 是 tools 里的文件夹名，img 是 img 里的图片）
   download = 要下载安装的（只放 Booth 链接）
   ja 日文简介，en 英文简介。每一行的引号和逗号要保留。 */
window.TOOLS = {
  online: [
    { name: "VRoid Item Flip", url: "item-flip/", img: "img/item-flip.webp", booth: 9541735,
      ja: "髪型と衣装の左右を反転します。右側のお団子を左側へ、片側だけの飾りを反対側へ。",
      en: "Mirror hair and outfits, so a one-sided design moves to the other side.",
      file: ".vroidcustomitem" },
    { name: "VRoid Chest Fit Tool", url: "chest-fit/", img: "img/chest-fit.webp", booth: 8806604,
      ja: "胸のパラメータを変えたときの、衣装テクスチャの歪みを補正します。ケープにも対応。",
      en: "Correct clothing textures that stretch when you change the chest settings. Capes included.",
      file: ".png / .vroidcustomitem" },
    { name: "Base Template Remover", url: "base-remover/", img: "img/base-remover.webp", booth: 9220426,
      ja: "VRoid では消せない最初のテンプレートを取り除き、別のテンプレートに置き換えます。",
      en: "Remove the first template VRoid will not let you delete, and pick another to replace it.",
      file: ".vroidcustomitem" }
  ],
  download: [
    { group: "Windows",
      items: [
        { name: "VRoid Reference Overlay Tool", booth: 7763258, ja: "参考画像を VRoid Studio の上に半透明で表示", en: "Keep a see-through reference image on top of VRoid Studio" },
        { name: "VRoid Thumbnails", booth: 8800249, ja: "エクスプローラーに .vroid などのプレビュー画像を表示", en: "Preview images for .vroid and related files in Explorer" },
        { name: "VRoid Real-time Multi-Angle Preview", booth: 8578917, ja: "編集しながら別の角度を小窓で確認（VRoid Studio 1.26.0 専用）", en: "A second live view while you edit (VRoid Studio 1.26.0 only)" }
      ] },
    { group: "Browser",
      items: [
        { name: "Image to VRMA", booth: 8893102, ja: "画像のポーズを読み取り、.vrma として書き出し", en: "Read a pose from an image and export it as .vrma" },
        { name: "VRM Material Effects Editor", booth: 8706892, ja: "VRM の透明度や発光を調整（無料版あり）", en: "Adjust transparency and glow on a VRM (free edition available)" }
      ] },
    { group: "Blender",
      items: [
        { name: "Hair Auto Rig V2", booth: 8575041, ja: "板ポリの髪にボーン・ウェイト・揺れを自動設定", en: "Bones, weights and physics for card hair, set up automatically" },
        { name: "VRM Toggle Helper", booth: 8651657, ja: "アクセサリーの表示・非表示を切り替え（VRM 0.x）", en: "Show or hide accessories with a toggle (VRM 0.x)" },
        { name: "VRM Collider UX", booth: 8656776, ja: "Spring Bone のコライダーを見やすく編集（VRM 0.x）", en: "Easier Spring Bone collider editing (VRM 0.x)" },
        { name: "VRM Spring Bone Preview", booth: 8575815, ja: "Spring Bone の揺れを Blender で確認", en: "Preview Spring Bone movement in Blender" }
      ] }
  ]
};
