// // 1. Exécuté à CHAQUE render (comme rien en Angular, c'est rare)
// useEffect(() => {
//   console.log("je run à chaque render")
// })

// // 2. Exécuté UNE SEULE FOIS au montage (= ngOnInit)
// useEffect(() => {
//   console.log("je run une seule fois")
// }, [])

// useEffect(() => {
//   // 1. Je dis au navigateur "écoute ça"
//   window.addEventListener("resize", maFonction)

//   // 2. Quand le composant disparaît, j'arrête d'écouter
//   return () => window.removeEventListener("resize", maFonction)
// }, [])

// // 3. Exécuté quand "search" change (= ngOnChanges sur search)
// useEffect(() => {
//   console.log("search a changé:", search)
// }, [search])

// // 4. Cleanup au démontage (= ngOnDestroy)
// useEffect(() => {
//   const timer = setInterval(() => console.log("tick"), 1000)
//   return () => clearInterval(timer)  // ← cleanup
// }, [])

