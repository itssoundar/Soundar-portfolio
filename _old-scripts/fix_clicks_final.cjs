const fs = require('fs');

let path = 'client/src/components/Projects.tsx';
let content = fs.readFileSync(path, 'utf-8');

// I am noticing that `pointer-events-auto` on the wrapper, combined with absolute overlays `z-[100]`,
// sometimes STILL gets blocked by the GSAP ScrollTrigger pinning container `pointer-events-auto`.
// Let's use standard native React onClick on a BUTTON, and give it the highest possible z-index and native interaction behavior.
// We will remove the absolute overlay tricks and just use a clean `<button>` that has `pointer-events: all !important`.
// We'll also remove any `pointer-events-none` from the parent GSAP containers that might be trickling down incorrectly,
// although we need it for the pin.

content = content.replace(
  /    <div \n      className="block w-full bg-white rounded-\[28px\] p-\[16px\] md:p-\[32px\] shadow-\[0_4px_24px_rgba\(0,0,0,0\.04\)\] border border-\[#eaeaea\] group transition-all duration-300 md:hover:shadow-\[0_8px_32px_rgba\(0,0,0,0\.08\)\] relative z-\[90\] text-left pointer-events-auto" \n      style=\{\{ WebkitTapHighlightColor: "transparent" \}\}>\n      \n      \{\/\* Mobile Click Target \(shows Drawer\) \*\/\}\n      <div \n        className="absolute inset-0 z-\[100\] md:hidden cursor-pointer"\n        onClick=\{\(e\) => \{\n          e\.preventDefault\(\);\n          e\.stopPropagation\(\);\n          console\.log\("Opening drawer from absolute target for", project\.id\);\n          setSelectedProject\(project\.id\);\n          setIsDrawerOpen\(true\);\n        \}\}\n        onTouchEnd=\{\(e\) => \{\n          \/\/ Use onTouchEnd as well for older iOS Safari\n          e\.preventDefault\(\);\n          e\.stopPropagation\(\);\n          console\.log\("Opening drawer from absolute touchEnd for", project\.id\);\n          setSelectedProject\(project\.id\);\n          setIsDrawerOpen\(true\);\n        \}\}\n      \/>\n      \n      \{\/\* Desktop Click Target \(navigates to page\) \*\/\}\n      <div \n        className="absolute inset-0 z-\[100\] hidden md:block cursor-pointer"\n        onClick=\{\(e\) => \{\n          e\.preventDefault\(\);\n          e\.stopPropagation\(\);\n          setLocation\(project\.link\);\n        \}\}\n      \/>\n      \n      <div className="flex flex-col md:flex-row gap-\[12px\] md:gap-\[24px\] items-stretch md:h-\[400px\] pointer-events-none relative z-10">/g,
  `    <button 
      type="button"
      onClick={(e) => {
        if (window.innerWidth <= 1024) {
          e.preventDefault();
          e.stopPropagation();
          console.log("Opening drawer for", project.id);
          setSelectedProject(project.id);
          setIsDrawerOpen(true);
        } else {
          setLocation(project.link);
        }
      }}
      className="block w-full bg-white rounded-[28px] p-[16px] md:p-[32px] shadow-[0_4px_24px_rgba(0,0,0,0.04)] border border-[#eaeaea] group transition-all duration-300 md:hover:shadow-[0_8px_32px_rgba(0,0,0,0.08)] relative z-[9999] text-left cursor-pointer appearance-none outline-none focus:outline-none" 
      style={{ WebkitTapHighlightColor: "transparent", pointerEvents: "auto" }}>
      
      <div className="flex flex-col md:flex-row gap-[12px] md:gap-[24px] items-stretch md:h-[400px] pointer-events-none relative z-10">`
);

content = content.replace(
  /      <\/div>\n    <\/div>\n  \);/g,
  `      </div>\n    </button>\n  );`
);

// ALSO check for the GSAP container pointer events
content = content.replace(
  /className="absolute inset-0 flex items-center justify-center z-\[80\] pointer-events-auto"/g,
  `className="absolute inset-0 flex items-center justify-center z-[80]" style={{ pointerEvents: "auto" }}`
);

fs.writeFileSync(path, content, 'utf-8');
