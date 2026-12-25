
//записать тему в константу, если записана в localStorage (dark light null)
const currentTheme = localStorage.getItem('theme');

//отслеживание тэга
const toggleSwitch = document.querySelector('#theme-switcher');

//применить тему если была изначально записана в localStorage
if (currentTheme) {
    //повесит на <html></html> атрибут 'data-theme' со значением = currentTheme
    document.documentElement.setAttribute('data-theme', currentTheme);
    //переставит #theme-switcher на странице во включенное положение
    if (currentTheme === 'dark') {
        toggleSwitch.checked = true;
    }
}

//берет данные из остлеженного клика по #theme-switcher и 1)вешает на html нужный атрибут 2)записывает тему в localStorage
function switchTheme(event) {
    if (event.target.checked) {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
    }
}

//отслеживает клик по #theme-switcher и передает данные из него в switchTheme
toggleSwitch.addEventListener('change', switchTheme, false);

{/* <div class="menu__actions">
                    <label for="theme-switcher" class="actions__pagination-buttons-theme">
                        <input id="theme-switcher" type="checkbox">
                        
                        <button class="button-theme button-theme__light button-theme_on"><object class="icon-theme icon-theme-sun" data="./img/icons/Sun.svg" type="image/svg+xml"></object></button>
                        <button class="button-theme button-theme__dark"><object class="icon-theme icon-theme-moon" data="./img/icons/Moon.svg" type="image/svg+xml"></object></button>
                    </label> */}