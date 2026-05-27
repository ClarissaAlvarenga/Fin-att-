import React, { useEffect, useState, useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  ScrollView,
  ImageBackground,
} from "react-native";
import Footer from "../components/Footer";
import LoadingScreen from "./LoadingScreen";
import { FinanceContext } from "../context/FinanceContext";

export default function DespesasScreen({ navigation }) {
  const [loading, setLoading] = useState(true);
  const [filtro, setFiltro] = useState("Mês");

  const { despesas } = useContext(FinanceContext);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return <LoadingScreen />;
  }

  const obterDespesasFiltradas = () => {
    const hoje = new Date();
    const hojeInicio = new Date(
      hoje.getFullYear(),
      hoje.getMonth(),
      hoje.getDate()
    );

    return despesas.filter((item) => {
      const dataItem = new Date(item.date + "T00:00:00");

      switch (filtro) {
        case "Hoje":
          return dataItem.getTime() === hojeInicio.getTime();

        case "Semana": {
          const diaSemana = hoje.getDay();
          const domingoAtual = new Date(hojeInicio);
          domingoAtual.setDate(hojeInicio.getDate() - diaSemana);

          return dataItem >= domingoAtual && dataItem <= hojeInicio;
        }

        case "Mês":
          return (
            dataItem.getMonth() === hoje.getMonth() &&
            dataItem.getFullYear() === hoje.getFullYear()
          );

        case "Ano":
          return dataItem.getFullYear() === hoje.getFullYear();

        default:
          return true;
      }
    });
  };

  const despesasFiltradas = obterDespesasFiltradas();

  const calcularTotal = () => {
    const total = despesasFiltradas.reduce((acc, item) => {
      const valorLimpo = parseFloat(
        item.value
          .replace("R$", "")
          .replace(/\./g, "")
          .replace(",", ".")
          .trim()
      );

      return acc + valorLimpo;
    }, 0);

    return total.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  };

  const formatarDataExibicao = (dataStr) => {
    const meses = [
      "Jan",
      "Fev",
      "Mar",
      "Abr",
      "Mai",
      "Jun",
      "Jul",
      "Ago",
      "Set",
      "Out",
      "Nov",
      "Dez",
    ];

    const data = new Date(dataStr + "T00:00:00");

    return `${data.getDate()} ${meses[data.getMonth()]}`;
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#9B35FF" />

      <ImageBackground
        source={require("../assets/fundo.png")}
        style={styles.header}
        resizeMode="cover"
      >
        <View style={styles.overlay}>
          <Text style={styles.title}>Despesas</Text>

          <View style={styles.filterContainer}>
            {["Hoje", "Semana", "Mês", "Ano"].map((tipo) => (
              <TouchableOpacity
                key={tipo}
                style={
                  filtro === tipo
                    ? styles.activeFilter
                    : styles.filterButton
                }
                onPress={() => setFiltro(tipo)}
              >
                <Text
                  style={
                    filtro === tipo
                      ? styles.activeFilterText
                      : styles.filterText
                  }
                >
                  {tipo}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ImageBackground>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Transações Recentes</Text>

        <ScrollView showsVerticalScrollIndicator={false}>
          {despesasFiltradas.length === 0 ? (
            <Text style={styles.noDataText}>
              Nenhuma despesa neste período.
            </Text>
          ) : (
            despesasFiltradas.map((item, index) => (
              <View key={index} style={styles.card}>
                <View style={styles.leftCard}>
                  <View
                    style={[
                      styles.iconBox,
                      { backgroundColor: item.color },
                    ]}
                  >
                    <Text style={styles.icon}>{item.icon}</Text>
                  </View>

                  <View>
                    <Text style={styles.cardTitle}>{item.title}</Text>
                    <Text style={styles.cardDate}>
                      {formatarDataExibicao(item.date)}
                    </Text>
                  </View>
                </View>

                <Text style={styles.value}>{item.value}</Text>
              </View>
            ))
          )}

          <View style={styles.totalCard}>
            <Text style={styles.totalText}>Total ({filtro})</Text>
            <Text style={styles.totalValue}>{calcularTotal()}</Text>
          </View>
        </ScrollView>
      </View>

      <TouchableOpacity
        style={styles.floatingButton}
        activeOpacity={0.7}
        onPress={() => navigation.navigate("adicionarDespesa")}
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
    backgroundColor: "#F8F2FC",
  },

  header: {
    height: 230,
    overflow: "hidden",
    borderBottomLeftRadius: 35,
    borderBottomRightRadius: 35,
  },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(110, 0, 255, 0.20)",
    paddingTop: 70,
    paddingHorizontal: 22,
  },

  title: {
    fontSize: 48,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 30,
  },

  filterContainer: {
    height: 70,
    backgroundColor: "rgba(255,255,255,0.35)",
    borderRadius: 25,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingHorizontal: 10,
  },

  filterButton: {
    paddingHorizontal: 15,
    paddingVertical: 12,
  },

  filterText: {
    color: "#2E184A",
    fontSize: 22,
  },

  activeFilter: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 18,
  },

  activeFilterText: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#2A143F",
  },

  content: {
    flex: 1,
    paddingHorizontal: 18,
    marginTop: 15,
  },

  sectionTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#24132F",
    marginBottom: 18,
  },

  noDataText: {
    fontSize: 18,
    color: "#6F6780",
    textAlign: "center",
    marginVertical: 30,
    fontStyle: "italic",
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 16,
    marginBottom: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    elevation: 5,
  },

  leftCard: {
    flexDirection: "row",
    alignItems: "center",
  },

  iconBox: {
    width: 62,
    height: 62,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },

  icon: {
    fontSize: 28,
  },

  cardTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#24132F",
  },

  cardDate: {
    color: "#6F6780",
    fontSize: 18,
    marginTop: 3,
  },

  value: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#24132F",
  },

  totalCard: {
    backgroundColor: "#E9D8FF",
    borderRadius: 22,
    padding: 20,
    marginTop: 10,
    marginBottom: 120,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  totalText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2E184A",
  },

  totalValue: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#6F00FF",
  },

  floatingButton: {
    position: "absolute",
    bottom: 35,
    right: 25,
    width: 75,
    height: 75,
    borderRadius: 100,
    backgroundColor: "#A63DFF",
    justifyContent: "center",
    alignItems: "center",
    elevation: 12,
  },

  floatingButtonText: {
    color: "#FFFFFF",
    fontSize: 42,
    fontWeight: "300",
    marginTop: -2,
  },
});