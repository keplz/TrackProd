import { Text, View } from "react-native";

import Screen from "../../../src/components/Screen";
import Card from "../../../src/components/Card";
import Input from "../../../src/components/Input";
import Button from "../../../src/components/Button";
import { spacing } from "@/src/theme";
import { router } from "expo-router";

export default function LoginScreen() {
  return (

    <Screen style={{ padding: spacing.md }}>

        <View style={{ marginBottom: spacing.md }}>
            <Text style={{ fontSize: spacing.lg, fontWeight: "bold", alignSelf: "center" }}>TrackProd</Text>
            <Text style={{ fontSize: spacing.md, color: "gray", alignSelf: "center" }}>Controle Inteligente de Produção</Text>
        </View>

        <Card style={{ marginBottom: spacing.md }}>
            <Input placeholder="Usuário" style={{ marginVertical: spacing.md }}/>
            <Input placeholder="Senha" secureTextEntry style={{ marginVertical: spacing.md }}/>
            <Button title="Entrar" onPress={() => {router.replace("/(app)/dashboard")}}/>
        </Card>

    </Screen>


  );
}