const menu = document.querySelector('.menu-toggle')
const navigation = document.getElementById('navigation')

if (menu && navigation) {
  menu.hidden = false
  navigation.dataset.collapsible = ''
  const setOpen = (open) => {
    menu.setAttribute('aria-expanded', String(open))
    navigation.classList.toggle('is-open', open)
  }
  menu.addEventListener('click', () => setOpen(menu.getAttribute('aria-expanded') !== 'true'))
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      setOpen(false)
      menu.focus()
    }
  })
}
