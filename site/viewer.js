const viewer=document.getElementById('viewer')
const film=viewer.querySelector('video')
if(viewer.showModal){
  document.querySelector('[data-watch]').onclick=event=>{
    event.preventDefault()
    viewer.showModal()
    if(film.ended)film.currentTime=0
    film.play().catch(()=>{})
  }
  document.getElementById('close').onclick=()=>viewer.close()
  viewer.onclose=()=>film.pause()
  viewer.onclick=e=>{if(e.target===viewer)viewer.close()}
}
