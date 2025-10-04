import Home from "./components/Home"
import AllArticles from "./Pages/AllArticles"
import Expriences from "./Pages/Exps"
import AllBooks from "./Pages/AllBooks"
import Courses from "./components/Courses"

let routes = [
    {path: '/' ,element: <Home/>},
    {path: '/Exps' ,element: <Expriences/>},
    {path: '/Articles' ,element: <AllArticles/>},
    {path: '/Books' ,element: <AllBooks/>},
    {path: '/Courses' ,element: <Courses/>}
]

export default routes;