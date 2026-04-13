import './style.css';
import { projects } from './src/projects.js';

let activeSection = null;
let scrollTimeout;

window.initTransition = function(section) {
    activeSection = section;
    const image = section.querySelector('.project-image');
    const title = section.querySelector('.project-title');
    const meta = section.querySelector('.project-meta');
    const sections = document.querySelectorAll('.project-section');
    const footer = document.getElementById('footer');
    const detailOverlay = document.getElementById('project-detail');
    const closeBtnContainer = document.getElementById('detail-close-container');
    const detailHeroTarget = document.getElementById('detail-hero-target');
    const detailContent = document.getElementById('detail-content');

    const imgRect = image.getBoundingClientRect();
    const titleRect = title.getBoundingClientRect();
    const metaRect = meta.getBoundingClientRect();

    const transitioningImg = image.cloneNode(true);
    transitioningImg.classList.add('transitioning-hero');
    transitioningImg.style.top = imgRect.top + 'px';
    transitioningImg.style.left = imgRect.left + 'px';
    transitioningImg.style.width = imgRect.width + 'px';
    transitioningImg.style.height = imgRect.height + 'px';
    transitioningImg.style.objectFit = 'cover';
    document.body.appendChild(transitioningImg);

    const transitioningTitle = title.cloneNode(true);
    transitioningTitle.classList.add('transitioning-text');
    transitioningTitle.style.top = titleRect.top + 'px';
    transitioningTitle.style.left = titleRect.left + 'px';
    transitioningTitle.style.width = titleRect.width + 'px';
    transitioningTitle.style.fontSize = '18px';
    document.body.appendChild(transitioningTitle);

    const transitioningMeta = meta.cloneNode(true);
    transitioningMeta.classList.add('transitioning-text');
    transitioningMeta.style.top = metaRect.top + 'px';
    transitioningMeta.style.left = metaRect.left + 'px';
    transitioningMeta.style.width = metaRect.width + 'px';
    document.body.appendChild(transitioningMeta);

    sections.forEach(s => s.classList.add('fade-out'));
    if(footer) footer.classList.add('fade-out');

    requestAnimationFrame(() => {
        detailOverlay.classList.remove('hidden');
        document.body.classList.add('detail-active');
        const targetRect = detailHeroTarget.getBoundingClientRect();
        
        transitioningImg.style.top = '0px';
        transitioningImg.style.left = '0px';
        transitioningImg.style.width = '100vw';
        transitioningImg.style.height = '85vh';
        transitioningImg.style.filter = 'grayscale(0)';

        transitioningTitle.style.top = (targetRect.bottom + 80) + 'px';
        transitioningTitle.style.left = (window.innerWidth >= 1024 ? 320 : 48) + 'px';
        transitioningTitle.style.fontSize = '32px';
        
        transitioningMeta.style.top = (targetRect.bottom + 130) + 'px';
        transitioningMeta.style.left = (window.innerWidth >= 1024 ? 320 : 48) + 'px';
    });

    setTimeout(() => {
        detailContent.classList.add('show');
        closeBtnContainer.classList.remove('pointer-events-none');
        closeBtnContainer.classList.add('opacity-100');
        
        detailHeroTarget.innerHTML = `<img class="w-full h-full object-cover" src="${image.src}"/>`;
        
        const titleWrap = document.createElement('div');
        titleWrap.id = 'detail-title-block';
        titleWrap.className = 'mb-16';
        titleWrap.innerHTML = `
            <h1 class="text-4xl font-bold tracking-tight text-black mb-2 uppercase">${title.innerText}</h1>
            <div class="font-['Inter'] uppercase tracking-[0.15em] text-[12px] font-medium text-on-surface-variant">${meta.innerText}</div>
        `;
        document.getElementById('detail-text-anchor').appendChild(titleWrap);

        document.body.removeChild(transitioningImg);
        document.body.removeChild(transitioningTitle);
        document.body.removeChild(transitioningMeta);
        
        detailOverlay.scrollTo(0, 0);
    }, 800);
}

window.reverseTransition = function() {
    if (!activeSection) return;

    const detailOverlay = document.getElementById('project-detail');
    const detailContent = document.getElementById('detail-content');
    const closeBtnContainer = document.getElementById('detail-close-container');
    const sections = document.querySelectorAll('.project-section');
    const footer = document.getElementById('footer');
    
    const heroImage = detailOverlay.querySelector('#detail-hero-target img');
    const titleBlock = detailOverlay.querySelector('#detail-title-block');

    const thumbImage = activeSection.querySelector('.project-image');
    const thumbTitle = activeSection.querySelector('.project-title');

    const thumbImgRect = thumbImage.getBoundingClientRect();
    const thumbTitleRect = thumbTitle.getBoundingClientRect();

    const heroRect = heroImage.getBoundingClientRect();
    const titleRect = titleBlock.getBoundingClientRect();

    const transImg = heroImage.cloneNode(true);
    transImg.classList.add('transitioning-hero');
    transImg.style.top = heroRect.top + 'px';
    transImg.style.left = heroRect.left + 'px';
    transImg.style.width = heroRect.width + 'px';
    transImg.style.height = heroRect.height + 'px';
    document.body.appendChild(transImg);

    const transTitle = titleBlock.querySelector('h1').cloneNode(true);
    transTitle.classList.add('transitioning-text');
    transTitle.style.top = titleRect.top + 'px';
    transTitle.style.left = titleRect.left + 'px';
    transTitle.style.width = 'auto';
    transTitle.style.fontSize = '32px';
    document.body.appendChild(transTitle);

    detailContent.classList.remove('show');
    closeBtnContainer.classList.add('pointer-events-none');
    closeBtnContainer.classList.remove('opacity-100');
    
    requestAnimationFrame(() => {
        detailOverlay.classList.add('hidden');
        document.body.classList.remove('detail-active');
        
        transImg.style.top = thumbImgRect.top + 'px';
        transImg.style.left = thumbImgRect.left + 'px';
        transImg.style.width = thumbImgRect.width + 'px';
        transImg.style.height = thumbImgRect.height + 'px';
        transImg.style.filter = 'grayscale(10%)';

        transTitle.style.top = thumbTitleRect.top + 'px';
        transTitle.style.left = thumbTitleRect.left + 'px';
        transTitle.style.fontSize = '18px';

        sections.forEach(s => s.classList.remove('fade-out'));
        if(footer) footer.classList.remove('fade-out');
    });

    setTimeout(() => {
        document.body.removeChild(transImg);
        document.body.removeChild(transTitle);
        document.getElementById('detail-hero-target').innerHTML = '';
        document.getElementById('detail-text-anchor').innerHTML = '';
        activeSection = null;
    }, 800);
}

window.toggleSearch = function() {
    const overlay = document.getElementById('search-overlay');
    if (overlay.classList.contains('hidden')) {
        overlay.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    } else {
        overlay.classList.add('hidden');
        document.body.style.overflow = '';
    }
}

function renderProjects() {
    const container = document.getElementById('projects-container');
    if (!container) return;
    
    projects.forEach(project => {
        const section = document.createElement('section');
        section.className = 'project-section grid grid-cols-1 md:grid-cols-12 gap-8 items-start group cursor-pointer';
        section.onclick = function() { window.initTransition(this); };
        
        section.innerHTML = `
            <div class="md:col-span-4 flex flex-col items-end text-right pt-8 info-col">
                <div class="mb-4">
                    <img alt="Brand Icon" class="w-10 h-10 object-contain invert" data-purpose="brand-icon" src="${project.brandIcon}"/>
                </div>
                <h2 class="project-title text-lg font-bold tracking-tight text-black mb-1 uppercase">${project.title}</h2>
                <div class="project-meta font-['Inter'] uppercase tracking-[0.15em] text-[10px] font-medium text-on-surface-variant mb-4">${project.meta}</div>
                <p class="project-desc text-[10px] leading-relaxed uppercase tracking-[0.1em] text-on-surface-variant/70 max-w-[240px]">
                    ${project.desc}
                </p>
            </div>
            <div class="md:col-span-8 overflow-hidden image-col">
                <div class="project-image-wrapper relative aspect-[16/10] bg-surface-container overflow-hidden">
                    <img alt="${project.title}" class="project-image w-full h-full object-cover grayscale-[10%] group-hover:grayscale-0 transition-all ${project.duration}" src="${project.image}"/>
                </div>
            </div>
        `;
        container.appendChild(section);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const loaderBg = document.getElementById('loader-bg');
    const loaderText = document.getElementById('loader-text');
    const navLogo = document.getElementById('nav-logo');

    renderProjects();

    // Removed sessionStorage temporarily so you can see it on every refresh
    document.body.style.overflow = 'hidden';
    
    // Add a slight delay so fonts/styles settle
    setTimeout(() => {
        if (!navLogo || !loaderBg || !loaderText) return;
        
        const targetRect = navLogo.getBoundingClientRect();
        const startRect = loaderText.getBoundingClientRect();
        const computedNavStyle = window.getComputedStyle(navLogo);
        
        // Detach loaderText to exact fixed coordinates where it currently sits
        loaderText.style.position = 'fixed';
        loaderText.style.top = startRect.top + 'px';
        loaderText.style.left = startRect.left + 'px';
        loaderText.style.margin = '0';
        loaderText.style.transform = 'none';
        
        // We explicitly do not appendChild to body, because moving the real DOM node makes browsers skip transitions
        
        // Use double requestAnimationFrame to force a paint cycle.
        // This ensures the browser registers the exact initial pixel coordinates
        // BEFORE it receives the final target coordinates + transition CSS.
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                // Apply 2s duration and delay color shift until last 0.6s
                loaderText.style.transition = 'top 2s cubic-bezier(0.76, 0, 0.24, 1), left 2s cubic-bezier(0.76, 0, 0.24, 1), font-size 2s cubic-bezier(0.76, 0, 0.24, 1), color 0.6s ease-out 1.4s';
                
                // Execute target positions
                loaderText.style.top = targetRect.top + 'px';
                loaderText.style.left = targetRect.left + 'px';
                loaderText.style.fontSize = computedNavStyle.fontSize;
                loaderText.style.color = computedNavStyle.color;
                
                // Ensure background is exactly 2s transitioning
                loaderBg.style.transition = 'transform 2s cubic-bezier(0.76, 0, 0.24, 1)';
                loaderBg.classList.add('slide-up');
            });
        });
        
        setTimeout(() => {
            loaderBg.style.display = 'none';
            loaderText.style.display = 'none';
            navLogo.classList.remove('opacity-0');
            document.body.style.overflow = '';
        }, 2050); // wait for 2s transition to finish
    }, 500);

    // Scroll listener
    window.addEventListener('scroll', () => {
        if (!document.body.classList.contains('detail-active')) {
            document.body.classList.add('is-scrolling');
            
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {
                document.body.classList.remove('is-scrolling');
            }, 300);
        }
    });

    // Footer toggle logic
    document.querySelectorAll('.footer-column').forEach(column => {
        column.addEventListener('click', () => {
            const content = column.querySelector('.footer-content');
            const icon = column.querySelector('.toggle-icon');
            
            if (content.classList.contains('hidden')) {
                content.classList.remove('hidden');
                icon.style.transform = 'rotate(45deg)';
            } else {
                content.classList.add('hidden');
                icon.style.transform = 'rotate(0deg)';
            }
        });
    });
});
