import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router } from '@inertiajs/react';
import { useState } from 'react';

export default function Index({ auth, books, filters }) {
    const [searchTerm, setSearchTerm] = useState(filters.search || '');

    const handleFilter = (params) => {
        router.get(route('books.index'), params, {
            preserveState: true, preserveScroll: true, replace: true,
        });
    };

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        handleFilter({ search: searchTerm });
    };

    const clearFilters = () => {
        setSearchTerm('');
        router.get(route('books.index'));
    };

    const hasActiveFilters = filters.search || filters.author_id || filters.publisher_id || filters.genre_id;

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-bold text-2xl text-white leading-tight tracking-widest uppercase">My Book Collection</h2>}
        >
            <Head title="Бібліотека" />

            <div className="min-h-screen bg-slate-900 py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    
                    {/* --- ПОШУК І СКИНДАННЯ --- */}
                    <div className="mb-10 flex flex-col items-center gap-4">
                        <form onSubmit={handleSearchSubmit} className="w-full max-w-xl relative">
                            <input 
                                type="text"
                                className="w-full bg-slate-800 text-white border border-slate-700 rounded-full py-3 px-6 pl-12 shadow-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all placeholder-slate-500"
                                placeholder="🔍 Знайти книгу..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </form>

                        {hasActiveFilters && (
                            <button 
                                onClick={clearFilters}
                                className="text-red-400 text-sm hover:text-red-300 transition underline decoration-dotted"
                            >
                                ✕ Скинути всі фільтри
                            </button>
                        )}
                    </div>

                    {/* --- ГРІД КАРТКИ --- */}
                    {books.length === 0 ? (
                        <div className="text-center py-20 bg-slate-800/50 rounded-2xl border border-dashed border-slate-700">
                            <p className="text-slate-500 text-xl">Нічого не знайдено 😔</p>
                            {hasActiveFilters && (
                                <button onClick={clearFilters} className="mt-4 text-emerald-500 hover:underline">
                                    Показати всі книги
                                </button>
                            )}
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {books.map((book) => (
                                <div key={book.id} className="relative group bg-slate-800 rounded-xl overflow-hidden shadow-xl border border-slate-700 hover:border-emerald-500/50 hover:shadow-2xl transition-all duration-300 flex flex-col">
                                    
                                    {/* Декоративна смужка */}
                                    <div className="h-2 bg-gradient-to-r from-emerald-400 to-cyan-500"></div>

                                    <div className="p-6 flex-1 flex flex-col">
                                        <div className="flex justify-between items-start mb-4 gap-2">
                                            <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors leading-tight">
                                                {book.title}
                                            </h3>
                                        </div>

                                        {/* Жанри (Кнопки) */}
                                        <div className="flex flex-wrap gap-2 mb-4">
                                            {book.genres.map(genre => (
                                                <button
                                                    key={genre.id}
                                                    onClick={() => handleFilter({ genre_id: genre.id })}
                                                    className={`text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider transition-colors
                                                        ${filters.genre_id == genre.id 
                                                            ? 'bg-emerald-600 text-white' 
                                                            : 'bg-slate-700 text-slate-300 hover:bg-emerald-500/20 hover:text-emerald-400'}
                                                    `}
                                                >
                                                    {genre.name}
                                                </button>
                                            ))}
                                        </div>

                                        <p className="text-slate-400 text-sm mb-6 line-clamp-3 flex-1">
                                            {book.description || 'Опис відсутній...'}
                                        </p>

                                        {/* Інфо блок (Автор і Видавництво) */}
                                        <div className="pt-4 border-t border-slate-700 grid grid-cols-2 gap-4 text-xs">
                                            
                                            {/* Автор */}
                                            <div className="flex flex-col">
                                                <span className="text-slate-500 font-semibold mb-1">Автор</span>
                                                <button 
                                                    onClick={() => handleFilter({ author_id: book.author.id })} 
                                                    className={`text-left truncate transition-colors ${filters.author_id == book.author.id ? 'text-emerald-400' : 'text-slate-300 hover:text-white'}`}
                                                >
                                                    {book.author.name} {book.author.surname}
                                                </button>
                                            </div>

                                            {/* Видавництво */}
                                            <div className="flex flex-col">
                                                <span className="text-slate-500 font-semibold mb-1">Видавництво</span>
                                                {book.publisher ? (
                                                    <button 
                                                        onClick={() => handleFilter({ publisher_id: book.publisher.id })} 
                                                        className={`text-left truncate transition-colors ${filters.publisher_id == book.publisher.id ? 'text-emerald-400' : 'text-slate-300 hover:text-white'}`}
                                                    >
                                                        {book.publisher.name}
                                                    </button>
                                                ) : (
                                                    <span className="text-slate-600 italic">Не вказано</span>
                                                )}
                                            </div>

                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}