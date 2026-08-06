import { Button, ScrollView, Text, View } from "react-native";

import { sectors, productionOrders } from "../../../src/mocks/dashboard";
import Screen from "../../../src/components/Screen";
import Card from "@/src/components/Card";
import { typography, spacing, colors } from "../../../src/theme";

export default function DashboardScreen() {
  return (
    <Screen>
        <ScrollView>
            {/*Header*/}
            <View>
                <Text style={{fontSize: typography.h2, fontWeight: "700", color: colors.text, alignSelf: "center", marginTop: spacing.md}}>
                Bom dia, Nathan
                </Text>

                <Text style={{fontSize: typography.body, color: colors.textSecondary, marginTop: spacing.sm, alignSelf: "center"}}>
                Bem-vindo ao TrackProd
                </Text>
            </View>

            {/* Produção dos Setores */}
            <Text style={{fontSize: typography.h2, fontWeight: "600", color: colors.text, marginTop: spacing.xl, marginBottom: spacing.md, alignSelf: "center"}}>
                Produção dos Setores
            </Text>
            {sectors.map((sector) => (
              <Card style={{margin: spacing.md}} key={sector.id}>
                <Text style={{fontSize: typography.h3, fontWeight: "600", color: colors.text}}>
                  {sector.name}
                </Text>

                <Text style={{fontSize: typography.body, color: colors.textSecondary, marginTop: spacing.sm}}>
                  Produção: {sector.production.toLocaleString("pt-BR")} un
                </Text>

                <Text style={{fontSize: typography.body, color: colors.textSecondary, marginTop: spacing.sm}}>
                  Eficiência: {sector.efficiency}%
                </Text>
              </Card>
            ))}
            {/* Ordens Ativas */}
            {productionOrders.map((order) => (
              <Card style={{margin: spacing.md}} key={order.id}>
                <Text style={{fontSize: typography.h3, fontWeight: "600", color: colors.text}}>
                  {order.name}
                </Text>

                <Text style={{fontSize: typography.body, color: colors.textSecondary, marginTop: spacing.sm}}>
                  Produto: {order.product}
                </Text>

                <Text style={{fontSize: typography.body, color: colors.textSecondary, marginTop: spacing.sm}}>
                  Em processo: {order.inProgress.toLocaleString("pt-BR")} un
                </Text>

                <Text style={{fontSize: typography.body, color: colors.textSecondary, marginTop: spacing.sm}}>
                  Concluídas: {order.completed.toLocaleString("pt-BR")} un
                </Text>

                <Text style={{fontSize: typography.body, color: colors.textSecondary, marginTop: spacing.sm}}>
                  Avarias: {order.defects} un
                </Text>
              </Card>
            ))}
            <View style={{marginBottom: spacing.xl}}>
              <Button
                title="Nova Produção"
                onPress={() => console.log("Nova Produção pressionada")}
              />
            </View>

            <View style={{marginBottom: spacing.xl}}>
              <Button
                title="Ver Ordens de Produção"
                onPress={() => console.log("Ver Ordens pressionada")}
              />
            </View>

            <View style={{marginBottom: spacing.xl}}>
              <Button
                title="Ver Relatórios"
                onPress={() => console.log("Ver Relatórios pressionada")}
              />
            </View>




            
        </ScrollView>
    </Screen>
  );
}