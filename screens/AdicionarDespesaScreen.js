import React, { useState, useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  ScrollView,
  TextInput,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

import Footer from "../components/Footer";
import { FinanceContext } from "../context/FinanceContext";

export default function AdicionarDespesaScreen({ navigation }) {
  const {
    salario: receitaGlobal,
    setSalario,
    setDespesas,
  } = useContext(FinanceContext);

  const [receita, setReceita] = useState(receitaGlobal || "0,00");
  const [despesa, setDespesa] = useState("0,00");
  const [descricao, setDescricao] = useState("");
  const [data, setData] = useState("");
  const [categoriaSelecionada, setCategoriaSelecionada] = useState(null);

  const categorias = [
    { nome: "Restaurante", icon: "🍴", color: "#FF8C66" },
    { nome: "Mercado", icon: "🛒", color: "#D95BFF" },
    { nome: "Academia", icon: "🏋️", color: "#FF5F8F" },
    { nome: "Transporte", icon: "🚌", color: "#9B5CFF" },
    { nome: "Moradia", icon: "🏠", color: "#4CD964" },
    { nome: "Saúde", icon: "❤️", color: "#FF6B3D" },
    { nome: "Educação", icon: "🎓", color: "#3D7DFF" },
    { nome: "Lazer", icon: "🎟️", color: "#FFC107" },
    { nome: "Outros", icon: "•••", color: "#8A56FF" },
  ];

  const formatarMoeda = (valor) => {
    const numeros = valor.replace(/\D/g, "");

    if (!numeros) return "0,00";

    const numero = parseInt(numeros, 10) / 100;

    return numero.toLocaleString("pt-BR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  const formatarData = (texto) => {
    const numeros = texto.replace(/\D/g, "");

    if (numeros.length <= 2) return numeros;

    if (numeros.length <= 4) {
      return `${numeros.slice(0, 2)}/${numeros.slice(2)}`;
    }

    return `${numeros.slice(0, 2)}/${numeros.slice(2, 4)}/${numeros.slice(4, 8)}`;
  };

  const adicionarDespesa = () => {
    // salva receita sempre
    setSalario(receita);

    // salva despesa somente se tiver valor
    if (despesa !== "0,00") {
      const categoria = categorias.find(
        (item) => item.nome === categoriaSelecionada
      );

      const novaDespesa = {
        icon: categoria?.icon || "💸",
        title: descricao || categoriaSelecionada || "Despesa",
        date: data
          ? data.split("/").reverse().join("-")
          : new Date().toISOString().split("T")[0],
        value: `R$ ${despesa}`,
        color: categoria?.color || "#FF00B8",
      };

      setDespesas((prevDespesas) => [
        novaDespesa,
        ...prevDespesas,
      ]);
    }

    navigation.navigate("Home");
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
          <View style={styles.headerTop}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => navigation.goBack()}
            >
              <Text style={styles.backText}>‹</Text>
            </TouchableOpacity>

            <Text style={styles.title}>Adicionar despesa</Text>

            <View style={styles.walletButton}>
              <Text style={styles.walletIcon}>💳</Text>
            </View>
          </View>
        </View>
      </ImageBackground>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          style={styles.content}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.card}>
            <Text style={styles.label}>Receita</Text>
            <TextInput
              value={receita}
              onChangeText={(text) => setReceita(formatarMoeda(text))}
              keyboardType="numeric"
              style={styles.inputGrande}
            />
          </View>

          <View style={styles.card}>
            <Text style={styles.label}>Despesa</Text>
            <TextInput
              value={despesa}
              onChangeText={(text) => setDespesa(formatarMoeda(text))}
              keyboardType="numeric"
              style={styles.inputGrande}
            />
          </View>

          <View style={styles.card}>
            <Text style={styles.label}>Categoria</Text>

            <View style={styles.grid}>
              {categorias.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.categoryCard,
                    categoriaSelecionada === item.nome &&
                      styles.categorySelected,
                  ]}
                  onPress={() => setCategoriaSelecionada(item.nome)}
                >
                  {categoriaSelecionada === item.nome && (
                    <View style={styles.checkBadge}>
                      <Text style={styles.checkText}>✓</Text>
                    </View>
                  )}

                  <View
                    style={[
                      styles.iconBox,
                      { backgroundColor: item.color },
                    ]}
                  >
                    <Text style={styles.icon}>{item.icon}</Text>
                  </View>

                  <Text style={styles.categoryText}>{item.nome}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.card}>
            <Text style={styles.label}>Descrição</Text>
            <TextInput
              placeholder="Ex: Supermercado"
              value={descricao}
              onChangeText={setDescricao}
              style={styles.input}
            />
          </View>

          <View style={styles.card}>
            <Text style={styles.label}>Data</Text>
            <TextInput
              placeholder="00/00/0000"
              value={data}
              onChangeText={(text) => setData(formatarData(text))}
              keyboardType="numeric"
              style={styles.input}
            />
          </View>

          <TouchableOpacity
            style={styles.button}
            onPress={adicionarDespesa}
          >
            <Text style={styles.buttonText}>Salvar</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>

      <Footer />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8F2FC" },
  header: {
    height: 170,
    borderBottomLeftRadius: 35,
    borderBottomRightRadius: 35,
    overflow: "hidden",
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(110,0,255,0.15)",
    paddingTop: 55,
    paddingHorizontal: 20,
  },
  headerTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  backButton: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.35)",
    justifyContent: "center",
    alignItems: "center",
  },
  backText: { color: "#FFF", fontSize: 40 },
  title: { color: "#FFF", fontSize: 22, fontWeight: "bold" },
  walletButton: {
    width: 52,
    height: 52,
    borderRadius: 18,
    backgroundColor: "#FF39B7",
    justifyContent: "center",
    alignItems: "center",
  },
  walletIcon: { fontSize: 24 },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    marginTop: -20,
    paddingBottom: 180,
  },
  card: {
    backgroundColor: "#FFF",
    borderRadius: 24,
    padding: 18,
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#24132F",
  },
  inputGrande: {
    height: 60,
    backgroundColor: "#FAF7FD",
    borderRadius: 16,
    paddingHorizontal: 16,
    fontSize: 22,
    color: "#24132F",
  },
  input: {
    height: 54,
    backgroundColor: "#FAF7FD",
    borderRadius: 16,
    paddingHorizontal: 16,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  categoryCard: {
    width: "30%",
    alignItems: "center",
    marginBottom: 18,
    paddingVertical: 10,
    borderRadius: 20,
    position: "relative",
  },
  categorySelected: {
    backgroundColor: "#F3E8FF",
    borderWidth: 2,
    borderColor: "#9B35FF",
    transform: [{ scale: 1.05 }],
  },
  checkBadge: {
    position: "absolute",
    top: 6,
    right: 6,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#9B35FF",
    justifyContent: "center",
    alignItems: "center",
  },
  checkText: {
    color: "#FFF",
    fontSize: 14,
    fontWeight: "bold",
  },
  iconBox: {
    width: 68,
    height: 68,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  icon: { fontSize: 28 },
  categoryText: {
    textAlign: "center",
    fontSize: 13,
    color: "#2E184A",
  },
  button: {
    height: 62,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 80,
    backgroundColor: "#9B35FF",
  },
  buttonText: {
    color: "#FFF",
    fontSize: 20,
    fontWeight: "bold",
  },
});