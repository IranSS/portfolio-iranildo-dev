import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Star, Code } from 'lucide-react';
import MenuBarComponent from '../components/MenuBarComponent';
import FooterComponent from '../components/FooterComponent';


function ProjectsPage() {
  const [repositorios, setRepositorios] = useState([]);
  const [filters, setFilters] = useState([]);
  const [definirFiltro, setDefinirFiltro] = useState([]);
  const [filtroLinguagemAtivado, setFiltroLinguagemAtivado] = useState(false);
  const [paginaAtual, setPaginaAtual] = useState(1);
  const [loading, setLoading] = useState(true);

  const itensPorPagina = 12;

  // Buscar repositórios do GitHub
  useEffect(() => {
    const fetchRepos = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://api.github.com/users/IranSS/repos?per_page=100&sort=updated');
        const data = await response.json();
        setRepositorios(data);

        // Extrair linguagens únicas
        const linguagens = [...new Set(data.map(repo => repo.language).filter(lang => lang !== null))];
        setFilters(linguagens.sort());
      } catch (error) {
        console.error('Erro ao buscar repositórios:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRepos();
  }, []);

  // Filtrar repositórios
  const reposFiltrados = filtroLinguagemAtivado
    ? repositorios.filter(repo => definirFiltro.includes(repo.language))
    : repositorios;

  const totalPaginas = Math.ceil(reposFiltrados.length / itensPorPagina);
  const inicio = (paginaAtual - 1) * itensPorPagina;
  const reposPaginados = reposFiltrados.slice(inicio, inicio + itensPorPagina);

  // Gerenciar filtros
  const toggleFilter = (language) => {
    if (definirFiltro.includes(language)) {
      const newFilters = definirFiltro.filter(lang => lang !== language);
      setDefinirFiltro(newFilters);
      setFiltroLinguagemAtivado(newFilters.length > 0);
    } else {
      setDefinirFiltro([...definirFiltro, language]);
      setFiltroLinguagemAtivado(true);
    }
    setPaginaAtual(1);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  return (
    <>
      <header>
        <MenuBarComponent />
      </header>

      <main className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-900 pt-20">
        <div className="section-container py-12">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Meus <span className="text-gradient">Projetos</span>
            </h1>
            <p className="text-gray-400 text-lg">
              Confira meus projetos mais recentes no GitHub
            </p>
          </motion.div>

          {/* Filters */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-12 p-6 rounded-lg bg-gradient-to-r from-gray-800 to-gray-700 border border-blue-500/20"
          >
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Code size={20} className="text-blue-400" />
              Filtrar por Linguagem
            </h3>
            <div className="flex flex-wrap gap-3">
              {filters.map((language) => (
                <button
                  key={language}
                  onClick={() => toggleFilter(language)}
                  className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                    definirFiltro.includes(language)
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/50'
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                >
                  {language}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Loading State */}
          {loading && (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-blue-500"></div>
            </div>
          )}

          {/* Projects Grid */}
          {!loading && (
            <>
              {reposPaginados.length > 0 ? (
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
                >
                  {reposPaginados.map((repo) => (
                    <motion.div
                      key={repo.id}
                      variants={itemVariants}
                      whileHover={{ y: -10 }}
                      className="group card overflow-hidden"
                    >
                      {/* Project Image */}
                      <div className="relative h-48 overflow-hidden rounded-lg mb-4 bg-gray-700">
                        <img
                          src={`https://opengraph.githubassets.com/1/${repo.full_name}`}
                          alt={repo.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      </div>

                      {/* Project Info */}
                      <div className="flex-1 flex flex-col">
                        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-blue-400 transition-colors line-clamp-2">
                          {repo.name}
                        </h3>

                        <p className="text-gray-400 text-sm mb-4 line-clamp-3 flex-1">
                          {repo.description || 'Sem descrição disponível'}
                        </p>

                        {/* Tech & Stars */}
                        <div className="flex items-center justify-between mb-4 text-sm">
                          {repo.language && (
                            <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 font-semibold">
                              {repo.language}
                            </span>
                          )}
                          <div className="flex items-center gap-1 text-yellow-400">
                            <Star size={16} />
                            <span>{repo.stargazers_count}</span>
                          </div>
                        </div>

                        {/* Links */}
                        <div className="flex gap-3 pt-4 border-t border-gray-700">
                          <a
                            href={repo.html_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-colors font-semibold"
                          >
                            <Github size={16} />
                            GitHub
                          </a>
                          {repo.homepage && (
                            <a
                              href={repo.homepage}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 text-white transition-colors font-semibold"
                            >
                              <ExternalLink size={16} />
                              Demo
                            </a>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-gray-400 text-lg">
                    Nenhum projeto encontrado com esses filtros
                  </p>
                </div>
              )}

              {/* Pagination */}
              {totalPaginas > 1 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-center items-center gap-4 mt-12"
                >
                  <button
                    onClick={() => setPaginaAtual(Math.max(1, paginaAtual - 1))}
                    disabled={paginaAtual === 1}
                    className="px-6 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 disabled:cursor-not-allowed text-white transition-colors font-semibold"
                  >
                    ← Anterior
                  </button>

                  <div className="flex gap-2">
                    {Array.from({ length: totalPaginas }, (_, i) => i + 1).map((page) => (
                      <button
                        key={page}
                        onClick={() => setPaginaAtual(page)}
                        className={`w-10 h-10 rounded-lg font-semibold transition-colors ${
                          paginaAtual === page
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                        }`}
                      >
                        {page}
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={() => setPaginaAtual(Math.min(totalPaginas, paginaAtual + 1))}
                    disabled={paginaAtual === totalPaginas}
                    className="px-6 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 disabled:cursor-not-allowed text-white transition-colors font-semibold"
                  >
                    Próximo →
                  </button>
                </motion.div>
              )}
            </>
          )}
        </div>
      </main>

      <FooterComponent />
    </>
  );
}

export default ProjectsPage;