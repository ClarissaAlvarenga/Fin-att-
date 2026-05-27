import React, { useEffect, useState, useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  ImageBackground,
  ScrollView,
} from "react-native";
import Footer from "../components/Footer";
import LoadingScreen from "./LoadingScreen";
import { FinanceContext } from "../context/FinanceContext";

export default function InvestimentoScreen({ navigation }) {
  const [loading, setLoading] = useState(true);
  const [abaAtiva, setAbaAtiva] = useState("Carteira");

  const { investimentos } = useContext(FinanceContext);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return <LoadingScreen />;
  }

  const converterValor = (valor) => {
    if (!valor) return 0;

    return parseFloat(
      valor
        .replace("R$", "")
        .replace(/\./g, "")
        .replace(",", ".")
        .trim()
    );
  };

  const totalInvestido = investimentos.reduce((acc, item) => {
    const valor = converterValor(item.value);

    if (item.tipo === "Resgate") {
      return acc - valor;
    }

    return acc + valor;
  }, 0);

  const formatar = (valor) => {
    return valor.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  };

  const rendimentosMock = [
    {
      icon: "💰",
      title: "Dividendos",
      desc: "Rendimentos simulados",
      value: "R$ 342,80",
      color: "#FF5F8F",
    },
    {
      icon: "📈",
      title: "Valorização",
      desc: "Ganho estimado",
      value: "R$ 198,50",
      color: "#48D597",
    },
  ];

  const historicoReal = investimentos.map((item) => ({
    ...item,
    desc: `${item.tipo} • ${
      item.date.split("-").reverse().join("/")
    }`,
  }));

  const carteiraReal = investimentos.filter(
    (item) => item.tipo === "Entrada"
  );

  const dadosPorAba = {
    Carteira: {
      valorPrincipal: formatar(totalInvestido),
      subtituloValor: "Patrimônio Investido",
      porcentagemGrafico: `${investimentos.length}`,
      tituloSecao: "Minha Carteira",
      itens: carteiraReal,
    },

    Rendimentos: {
      valorPrincipal: "R$ 342,80",
      subtituloValor: "Rendimentos estimados",
      porcentagemGrafico: "+8%",
      tituloSecao: "Rendimentos",
      itens: rendimentosMock,
    },

    Histórico: {
      valorPrincipal: `${investimentos.length}`,
      subtituloValor: "Movimentações",
      porcentagemGrafico: "Hist",
      tituloSecao: "Histórico",
      itens: historicoReal,
    },
  };

  const conteudoAtual = dadosPorAba[abaAtiva];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#B14DFF" />

      <ImageBackground
        source={require("../assets/fundo.png")}
        style={styles.background}
        imageStyle={styles.backgroundImage}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Investimentos</Text>

          <View style={styles.tabsContainer}>
            {["Carteira", "Rendimentos", "Histórico"].map((tab) => (
              <TouchableOpacity
                key={tab}
                style={abaAtiva === tab ? styles.activeTab : styles.tab}
                onPress={() => setAbaAtiva(tab)}
              >
                <Text
                  style={
                    abaAtiva === tab
                      ? styles.activeTabText
                      : styles.tabText
                  }
                >
                  {tab}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.mainCard}>
          <View style={styles.cardLeft}>
            <Text style={styles.mainValue}>
              {conteudoAtual.valorPrincipal}
            </Text>

            <Text style={styles.subTitle}>
              {conteudoAtual.subtituloValor}
            </Text>
          </View>

          <View style={styles.chartCircle}>
            <View style={styles.innerCircle}>
              <Text style={styles.chartText}>
                {conteudoAtual.porcentagemGrafico}
              </Text>
            </View>
          </View>
        </View>
      </ImageBackground>

      <Text style={styles.sectionTitle}>
        {conteudoAtual.tituloSecao}
      </Text>

      <ScrollView
        showsVerticalScrollIndicator={false}
        style={styles.scrollList}
      >
        {conteudoAtual.itens.length === 0 ? (
          <Text style={styles.emptyText}>
            Nenhum investimento ainda.
          </Text>
        ) : (
          conteudoAtual.itens.map((item, index) => (
            <View key={index} style={styles.tipCard}>
              <View style={styles.tipLeft}>
                <View
                  style={[
                    styles.iconContainer,
                    { backgroundColor: item.color },
                  ]}
                >
                  <Text style={styles.tipIcon}>
                    {item.icon}
                  </Text>
                </View>

                <View>
                  <Text style={styles.tipTitle}>
                    {item.title}
                  </Text>

                  <Text style={styles.tipDesc}>
                    {item.desc || item.tipo}
                  </Text>
                </View>
              </View>

              <Text style={styles.tipValue}>
                {item.value}
              </Text>
            </View>
          ))
        )}

        <View style={{ height: 120 }} />
      </ScrollView>

      <TouchableOpacity
        style={styles.floatingButton}
        onPress={() =>
          navigation.navigate("adicionarInvestimento")
        }
      >
        <Text style={styles.floatingButtonText}>+</Text>
      </TouchableOpacity>

      <Footer />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9F6FC",
  },

  background: {
    height: 380,
    paddingHorizontal: 22,
    paddingTop: 60,
  },

  backgroundImage: {
    borderBottomLeftRadius: 35,
    borderBottomRightRadius: 35,
  },

  header: {
    marginBottom: 35,
  },

  title: {
    fontSize: 48,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 24,
  },

  tabsContainer: {
    flexDirection: "row",
    backgroundColor: "rgba(255,255,255,0.25)",
    borderRadius: 24,
    padding: 6,
  },

  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: "center",
  },

  activeTab: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    paddingVertical: 12,
    alignItems: "center",
  },

  tabText: {
    fontSize: 16,
    color: "#FFFFFF",
  },

  activeTabText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#6E00FF",
  },

  mainCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 32,
    padding: 24,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    elevation: 8,
  },

  cardLeft: {
    flex: 1,
  },

  mainValue: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#2E184A",
  },

  subTitle: {
    fontSize: 16,
    color: "#7B6F93",
    marginTop: 4,
  },

  chartCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#6E00FF",
    justifyContent: "center",
    alignItems: "center",
  },

  innerCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },

  chartText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#6E00FF",
  },

  sectionTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#5A2C87",
    marginTop: 28,
    marginBottom: 18,
    marginHorizontal: 22,
  },

  scrollList: {
    flex: 1,
    paddingHorizontal: 22,
  },

  emptyText: {
    textAlign: "center",
    marginTop: 40,
    fontSize: 18,
    color: "#7B6F93",
  },

  tipCard: {
    backgroundColor: "#FFFFFF",
    marginBottom: 14,
    borderRadius: 24,
    padding: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    elevation: 4,
  },

  tipLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },

  iconContainer: {
    width: 58,
    height: 58,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },

  tipIcon: {
    fontSize: 26,
  },

  tipTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2E184A",
  },

  tipDesc: {
    fontSize: 14,
    color: "#7B6F93",
    marginTop: 2,
  },

  tipValue: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2E184A",
  },

  floatingButton: {
    position: "absolute",
    bottom: 35,
    right: 25,
    width: 75,
    height: 75,
    borderRadius: 100,
    backgroundColor: "#B14DFF",
    justifyContent: "center",
    alignItems: "center",
    elevation: 12,
  },

  floatingButtonText: {
    color: "#FFFFFF",
    fontSize: 42,
    fontWeight: "300",
  },
});