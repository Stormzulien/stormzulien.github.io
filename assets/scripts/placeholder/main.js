"use strict";

import bgimgs from "@data/bgimages.json" with { type: "json" };
import links from "@data/links.json" with { type: "json" };

{ // set random background image
  const RANDOM_IMG_DIR = "/assets/media/random_images/";  
  const randIdx = Math.floor(Math.random() * bgimgs.length);
  const randImg = bgimgs[ randIdx ];

  document.body.style.backgroundImage = `url("${RANDOM_IMG_DIR + randImg.file}")`;

  // image credit
  const $imgCreditLinkContainer = document.querySelector("#img-credit > span#link");
  const OWN_IMG_TEXT = "own";

  if (randImg.credit.isOwn) {
    $imgCreditLinkContainer.textContent = OWN_IMG_TEXT;
  } else {
    const $link = document.createElement("a");
      $link.target = "_blank";
      $link.href = randImg.credit.source;
      $link.rel = "noopener noreferrer";
      $link.textContent = randImg.credit.text;
    
    $imgCreditLinkContainer.append($link);
  }
}

{ // display links
  const SOCIAL_ICONS_DIR = "/assets/media/social_icons/";
  const COPIED_ICON_DISPLAY_TIME = 3; // seconds
  const $links = document.querySelector("#links");

  const DEFAULT_LINK = {
    name: "Link",
    icon: "default.svg",
    action: "link",
    // content: "https://www.example.com",
    content: "#",
    visible: true
  };

  const stdLinks = links.map(link => ({ ...DEFAULT_LINK, ...link }));
  
  for (const link of stdLinks) {
    if (link.visible) {
      const $li = document.createElement("li");
      const $img = document.createElement("img");
        $img.src = SOCIAL_ICONS_DIR + link.icon;
        $img.alt = `${link.name} logo`;

      switch (link.action) {
        case "link": {
          const $a = document.createElement("a");
            $a.href = link.content;
            $a.target = "_blank";
            $a.rel = "noopener noreferrer";
            $a.title = link.name;

          $a.append($img);
          $li.append($a);
        } break;
        case "copy": {
          $li.classList.add("copy");
          const $btn = document.createElement("button");
            $btn.title = `${link.name} (copy)`;
          
          let timeoutId;
          $btn.addEventListener("click", () => {
            navigator.clipboard.writeText(link.content);

            clearTimeout(timeoutId);
            $li.classList.add("copied");
            timeoutId = setTimeout(() => {
              $li.classList.remove("copied");
            }, COPIED_ICON_DISPLAY_TIME * 1000);
          });

          $btn.append($img);
          $li.append($btn);
        } break;
        default: break;
      }

      $links.append($li);
    }
  }
}

localStorage.setItem("debug", "{}");
