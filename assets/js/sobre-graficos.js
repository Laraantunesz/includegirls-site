// Nitidez em telas com zoom/escala e padronização da fonte Rawline
Chart.defaults.devicePixelRatio = Math.max(window.devicePixelRatio || 1, 2);
Chart.defaults.font.family = "'Rawline', Arial, sans-serif";
Chart.defaults.font.size = 13;
Chart.defaults.color = "#493364";

document.addEventListener("DOMContentLoaded", () => {
  let activeMetrica = "ingressantes";
  let activeCurso = "todos";

  let chartBarras = null;
  let chartDonut = null;

  const ROTULOS_METRICA = {
    ingressantes: "Ingressantes",
    formados: "Formados",
    evasao: "Evasão"
  };

  const ROTULOS_CURSO = {
    todos: "Todos os cursos da FACOM • 2021–2026",
    bcc: "Ciência da Computação (BCC) • 2021–2026",
    "bsi-udi": "Sistemas de Informação — Uberlândia • 2021–2026",
    "bsi-mc": "Sistemas de Informação — Monte Carmelo • 2021–2026",
    bia: "Inteligência Artificial (BIA) • Início em 2026"
  };

  // Elementos DOM
  const botoesMetrica = document.querySelectorAll("#filtro-metrica .btn-filtro");
  const botoesCurso = document.querySelectorAll("#filtro-curso .btn-filtro");
  const areaGraficos = document.getElementById("area-graficos");
  const avisoVazio = document.getElementById("aviso-dados-vazio");
  const corpoTabela = document.getElementById("corpo-tabela-dados");
  const elTituloBarras = document.getElementById("titulo-grafico-barras");
  const elSubtituloBarras = document.getElementById("subtitulo-grafico-barras");
  const elSubtituloDonut = document.getElementById("subtitulo-grafico-donut");

  // Processar dados conforme filtros
  function obterDadosFiltrados() {
    const anos = DADOS_FACOM.anos;
    const metricaObj = DADOS_FACOM.metricas[activeMetrica];

    let dadosF = Array(anos.length).fill(0);
    let dadosM = Array(anos.length).fill(0);

    if (activeCurso === "todos") {
      Object.keys(metricaObj).forEach((key) => {
        if (key !== "titulo") {
          metricaObj[key].forEach((item, idx) => {
            dadosF[idx] += item.f;
            dadosM[idx] += item.m;
          });
        }
      });
    } else {
      const cursoDados = metricaObj[activeCurso] || [];
      cursoDados.forEach((item, idx) => {
        dadosF[idx] = item.f;
        dadosM[idx] = item.m;
      });
    }

    return { anos, dadosF, dadosM };
  }

  // Renderizar / Atualizar Gráficos
  function atualizarVisualizacao() {
    const { anos, dadosF, dadosM } = obterDadosFiltrados();
    const totalF = dadosF.reduce((a, b) => a + b, 0);
    const totalM = dadosM.reduce((a, b) => a + b, 0);
    const totalGeral = totalF + totalM;

    // Caso especial: BIA antes de 2026 em Formados
    if (totalGeral === 0) {
      areaGraficos.style.display = "none";
      avisoVazio.style.display = "block";
      return;
    } else {
      areaGraficos.style.display = "grid";
      avisoVazio.style.display = "none";
    }

    // Atualizar títulos e subtítulos limpos
    if (elTituloBarras) {
      elTituloBarras.textContent = `Evolução Anual — ${ROTULOS_METRICA[activeMetrica]}`;
    }

    if (elSubtituloBarras) {
      elSubtituloBarras.textContent = ROTULOS_CURSO[activeCurso];
    }

    if (elSubtituloDonut) {
      elSubtituloDonut.textContent =
        activeCurso === "bia" ? "Dados de 2026" : "Total do período (2021–2026)";
    }

    // 1. Gráfico de Barras Agrupadas
    if (chartBarras) {
      chartBarras.data.labels = anos;
      chartBarras.data.datasets[0].data = dadosF;
      chartBarras.data.datasets[1].data = dadosM;
      chartBarras.update();
    } else {
      const ctxBarras = document.getElementById("chartBarrasAnual").getContext("2d");
      chartBarras = new Chart(ctxBarras, {
        type: "bar",
        data: {
          labels: anos,
          datasets: [
            {
              label: "Feminino",
              data: dadosF,
              backgroundColor: "#D4145A",
              borderRadius: 4,
              borderSkipped: false
            },
            {
              label: "Masculino",
              data: dadosM,
              backgroundColor: "#493364",
              borderRadius: 4,
              borderSkipped: false
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: "top",
              onClick: null,
              labels: {
                usePointStyle: true,
                pointStyle: "circle",
                padding: 16,
                font: {
                  family: "'Rawline', Arial, sans-serif",
                  size: 13,
                  weight: "600"
                }
              }
            },
            tooltip: {
              backgroundColor: "rgba(73, 51, 100, 0.82)",
              padding: 10,
              cornerRadius: 8,
              caretPadding: 12,
              callbacks: {
                label: function (context) {
                  const val = context.raw;
                  const idx = context.dataIndex;
                  const datasets = context.chart.data.datasets;
                  const totalAno =
                    (datasets[0].data[idx] || 0) + (datasets[1].data[idx] || 0);
                  const pct =
                    totalAno > 0
                      ? ((val / totalAno) * 100).toFixed(1).replace(".", ",")
                      : "0,0";
                  return ` ${context.dataset.label}: ${val} (${pct}%)`;
                }
              }
            }
          },
          scales: {
            x: { grid: { display: false } },
            y: { beginAtZero: true, grid: { color: "#f2ebf7" } }
          }
        }
      });
    }

    // 2. Gráfico de Rosca (Proporção Total)
    const pctF =
      totalGeral > 0
        ? ((totalF / totalGeral) * 100).toFixed(1).replace(".", ",")
        : "0,0";

    if (chartDonut) {
      chartDonut.data.datasets[0].data = [totalF, totalM];
      chartDonut.options.plugins.title.text = `${pctF}% Feminino`;
      chartDonut.update();
    } else {
      const ctxDonut = document.getElementById("chartDonutProporcao").getContext("2d");
      chartDonut = new Chart(ctxDonut, {
        type: "doughnut",
        data: {
          labels: ["Feminino", "Masculino"],
          datasets: [
            {
              data: [totalF, totalM],
              backgroundColor: ["#D4145A", "#493364"],
              borderWidth: 2,
              borderColor: "#ffffff"
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: "65%",
          plugins: {
            legend: {
              position: "bottom",
              onClick: null,
              labels: {
                usePointStyle: true,
                pointStyle: "circle",
                padding: 16,
                font: {
                  family: "'Rawline', Arial, sans-serif",
                  size: 13,
                  weight: "600"
                }
              }
            },
            title: {
              display: true,
              text: `${pctF}% Feminino`,
              position: "top",
              padding: { bottom: 12 },
              font: {
                family: "'Rawline', Arial, sans-serif",
                size: 18,
                weight: "700"
              },
              color: "#D4145A"
            },
            tooltip: {
              backgroundColor: "rgba(73, 51, 100, 0.82)",
              padding: 10,
              cornerRadius: 8,
              caretPadding: 12,
              callbacks: {
                label: function (context) {
                  const val = context.raw;
                  const dados = context.dataset.data;
                  const soma = dados.reduce((a, b) => a + b, 0);
                  const pct =
                    soma > 0
                      ? ((val / soma) * 100).toFixed(1).replace(".", ",")
                      : "0,0";
                  return ` ${context.label}: ${val} (${pct}%)`;
                }
              }
            }
          }
        }
      });
    }

    // 3. Atualizar Tabela de Acessibilidade
    corpoTabela.innerHTML = "";
    anos.forEach((ano, idx) => {
      const f = dadosF[idx];
      const m = dadosM[idx];
      const t = f + m;
      const pct = t > 0 ? ((f / t) * 100).toFixed(1).replace(".", ",") : "0,0";
      corpoTabela.innerHTML += `
        <tr>
          <td><strong>${ano}</strong></td>
          <td style="color: #D4145A; font-weight: 600;">${f}</td>
          <td style="color: #493364; font-weight: 600;">${m}</td>
          <td><strong>${t}</strong></td>
          <td><span style="background: #faf7fc; padding: 2px 8px; border-radius: 12px; font-weight: 600; color: #D4145A;">${pct}%</span></td>
        </tr>
      `;
    });
  }

  // Escutadores de Eventos
  botoesMetrica.forEach((btn) => {
    btn.addEventListener("click", () => {
      botoesMetrica.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeMetrica = btn.getAttribute("data-metrica");
      atualizarVisualizacao();
    });
  });

  botoesCurso.forEach((btn) => {
    btn.addEventListener("click", () => {
      botoesCurso.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCurso = btn.getAttribute("data-curso");
      atualizarVisualizacao();
    });
  });

  // Inicialização
  atualizarVisualizacao();
});