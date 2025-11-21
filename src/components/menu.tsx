import React from 'react'
import './menu.css'

// 1. Veri yapımızı (sözleşmemizi) tanımlıyoruz
interface MenuProps {
  title: string;
}

// 2. Bileşene bu yapıyı kullanacağını söylüyoruz
// 'props' içinden 'title'ı çekip alıyoruz (destructuring)
function Menu({ title }: MenuProps) {
  return (
    <div className="arka">
        {/* 3. Artık sabit yazı yerine gelen veriyi kullanıyoruz */}
        <h3 className="logo">{title}</h3>
        <ul className="menu">
            <li className="menu-item">
                Home
            </li>
            <li className="menu-item">
                About
            </li>
            <li className="menu-item">
                Contact
            </li>
        </ul>

    </div>
  )
}

export default Menu