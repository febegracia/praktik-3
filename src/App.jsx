import React, { useState } from 'react';
import './App.css';

// Import komponen
import Header from './components/Header/Header';
import UserCard from './components/UserCard/UserCard';
import ProductList from './components/ProductList/ProductList';
import Button from './components/Button/Button';

function App() {
    // State untuk data user yang login
    const [currentUser] = useState({
        name: 'Admin',
        avatar: '/images/ahmad.jpeg'
    });

    // State untuk data users
    const [users, setUsers] = useState([
        {
            id: 1,
            name: 'Ahmad Rizki',
            email: 'ahmad@example.com',
            role: 'Admin',
            avatar: '/images/ahmad.jpeg',
            isActive: true
        },
        {
            id: 2,
            name: 'Sari Dewi',
            email: 'sari@example.com',
            role: 'User',
            avatar: '/images/sari.jpeg',
            isActive: true
        },
        {
            id: 3,
            name: 'Budi Santoso',
            email: 'budi@example.com',
            role: 'Moderator',
            avatar: '/images/budi.jpeg',
            isActive: false
        }
    ]);

    // State untuk data products
    const [products, setProducts] = useState([
        {
            id: 1,
            name: 'Laptop ASUS VivoBook',
            price: 8500000,
            category: 'Electronics',
            image: '/images/laptop.jpeg',
            stock: 5
        },
        {
            id: 2,
            name: 'Smartphone Samsung A54',
            price: 4200000,
            category: 'Electronics',
            image: '/images/samsung.jpeg',
            stock: 0
        },
        {
            id: 3,
            name: 'Buku Pemrograman React',
            price: 150000,
            category: 'Books',
            image: '/images/buku.jpeg',
            stock: 10
        },
        {
            id: 4,
            name: 'Mouse Wireless Logitech',
            price: 350000,
            category: 'Electronics',
            image: '/images/mouse.jpeg',
            stock: 15
        }
    ]);

    // Handler functions
    const handleEditUser = (userId) => {
        alert(`Edit user dengan ID: ${userId}`);
    };

    const handleDeleteUser = (userId) => {
        setUsers(users.filter(user => user.id !== userId));
    };

    const handleAddToCart = (product) => {
        alert(`Menambahkan ${product.name} ke keranjang`);
    };

    const handleAddNewUser = () => {
        const newUser = {
            id: users.length + 1,
            name: `User Baru ${users.length + 1}`,
            email: `user${users.length + 1}@example.com`,
            role: 'User',
            avatar: '/images/default-user.jpeg',
            isActive: true
        };
        setUsers([...users, newUser]);
    };

    const handleAddNewProduct = () => {
        const newProduct = {
            id: products.length + 1,
            name: `Produk Baru ${products.length + 1}`,
            price: Math.floor(Math.random() * 1000000) + 100000,
            category: 'Other',
            image: '/images/default-product.jpeg',
            stock: Math.floor(Math.random() * 20)
        };
        setProducts([...products, newProduct]);
    };

    return (
        <div className="App">
            {/* Header Component dengan props */}
            <Header
                title="Demo Komponen React dengan Props"
                subtitle="Pemrograman Web Modern - Pertemuan 3"
                user={currentUser}
            />
            
            <main className="App-main">
                {/* Section Users - CENTERED */}
                <section className="section centered-section">
                    <div className="section-header-center">
                        <h2>Manajemen Pengguna ({users.length} users)</h2>
                        <Button
                            variant="success"
                            onClick={handleAddNewUser}
                        >
                            + Tambah User
                        </Button>
                    </div>

                    <div className="users-vertical">
                        {users.map(user => (
                            <UserCard
                                key={user.id}
                                user={user}
                                onEdit={handleEditUser}
                                onDelete={handleDeleteUser}
                            />
                        ))}
                    </div>
                </section>

                {/* Section Products - CENTERED */}
                <section className="section centered-section">
                    <div className="section-header-center">
                        <h2>Katalog Produk</h2>
                        <Button
                            variant="primary"
                            onClick={handleAddNewProduct}
                        >
                            + Tambah Produk
                        </Button>
                    </div>
                    <ProductList
                        products={products}
                        onAddToCart={handleAddToCart}
                    />
                </section>
            </main>
        </div>
    );
}

export default App;