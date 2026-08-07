import { StyleSheet, Button, ScrollView, Text, View, FlatList, } from "react-native";

import { sectors, productionOrders } from "../../../src/mocks/dashboard";
import Screen from "../../../src/components/Screen";
import Card from "@/src/components/Card";
import { typography, spacing, colors, radius } from "../../../src/theme";

export default function DashboardScreen() {
  return (
    <Screen>
        <ScrollView
          style={styles.container}
          showsVerticalScrollIndicator={false}
        >
            {/*Header*/}
            <View style={styles.header}>
                <Text style={styles.title}>
                Bom dia, Nathan
                </Text>

                <Text style={styles.subtitle}>
                Bem-vindo ao TrackProd
                </Text>
            </View>

            {/* Produção dos Setores */}
            <Text style={styles.sectionTitle}>
                Produção dos Setores
            </Text>

             <FlatList
                horizontal
                data={sectors}
                keyExtractor={(item) => item.id}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.carousel}
                renderItem={({ item }) => {

                    const progress = Math.min(
                      (item.production / item.target) * 100,
                      100
                    );

                  return (
                    <Card style={styles.sectorCard}>

                        <Text style={styles.cardTitle}>
                            {item.name}
                        </Text>

                        <Text style={styles.label}>
                            Produção
                        </Text>

                        <Text style={styles.production}>
                            {item.production.toLocaleString("pt-BR")} un / {item.target.toLocaleString("pt-BR")} un
                        </Text>

                        <Text style={styles.label}>
                            Eficiência
                        </Text>
 
                        {/* Barra */}

                         <View style={styles.progressBackground}>
                            <View
                                style={[
                                    styles.progressFill,
                                    {
                                        width: `${progress}%`,
                                    },
                                ]}
                            />
                        </View>

                        <Text style={styles.efficiency}>
                            {progress.toFixed(0)}%
                        </Text>

                    </Card>
                  );
                }}
            />
             {/* Ordens Ativas */}
            <Text style={styles.sectionTitle}>
                Ordens de Produção
            </Text>


            <FlatList
                horizontal
                data={productionOrders}
                keyExtractor={(item) => item.id}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.carousel}
                renderItem={({ item }) => (
                  <Card style={styles.orderCard}>

                    <Text style={styles.orderProduct}>
                        {item.name}
                    </Text>

                    <View style={styles.divider} />

                    <View style={styles.orderRow}>
                        <Text style={styles.label}>
                            Em processo
                        </Text>

                        <Text style={styles.processValue}>
                            {item.inProgress.toLocaleString("pt-BR")}
                        </Text>
                    </View>

                    <View style={styles.orderRow}>
                        <Text style={styles.label}>
                            Concluídas
                        </Text>

                        <Text style={styles.successValue}>
                            {item.completed.toLocaleString("pt-BR")}
                        </Text>
                    </View>

                    <View style={styles.orderRow}>
                        <Text style={styles.label}>
                            Avarias
                        </Text>

                        <Text style={styles.errorValue}>
                            {item.defects.toLocaleString("pt-BR")}
                        </Text>
                    </View>

                </Card>
              )}
            />
            <View style={styles.actions}>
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
            </View>
        </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: spacing.lg,
    backgroundColor: colors.background,
  },

  header: {
    marginBottom: spacing.xl,
  },

  title: {
    fontSize: typography.h1,
    fontWeight: "700",
    color: colors.text,
    alignSelf: "center",
    marginTop: spacing.md,
  },

  subtitle: {
    fontSize: typography.body,
    color: colors.textSecondary,
    marginTop: spacing.xs,
    alignSelf: "center",
  },
  
  sectionTitle: {
    fontSize: typography.h2,
    fontWeight: "600",
    color: colors.text,
    marginTop: spacing.xl,
    marginBottom: spacing.md,
  },

  cardTitle: {
    fontSize: typography.h3,
    fontWeight: "600",
    color: colors.text,
    marginBottom: spacing.sm,
  },

  cardText: {
    marginBottom: spacing.xs,
    fontSize: typography.body,
    color: colors.textSecondary,
  },

  actions: {
    marginTop: spacing.md,
    gap: spacing.md,
  },




  carousel: {
    paddingRight: spacing.lg,
},




  sectorCard: {
      width: 260,
      marginRight: spacing.md,
  },

  label: {
      fontSize: typography.small,
      color: colors.textSecondary,
  },

  production: {
      fontSize: typography.h2,
      color: colors.text,
      fontWeight: "700",
  },

  progressBackground: {
      height: 8,
      backgroundColor: colors.border,
      borderRadius: radius.full,
      marginTop: spacing.sm,
      overflow: "hidden",
  },

  progressFill: {
      height: "100%",
      backgroundColor: colors.primary,
      borderRadius: radius.full,
  },

  efficiency: {
      marginTop: spacing.sm,
      fontSize: typography.small,
      color: colors.text,
  },

  orderCard: {
    width: 280,
    marginRight: spacing.md,
  },



  orderProduct: {
      fontSize: typography.h2,
      fontWeight: "700",
      height: 50,
      color: colors.text,
  },

  divider: {
      height: 1,
      backgroundColor: colors.divider,
      marginVertical: spacing.md,
  },

  orderRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: spacing.sm,
  },

  processValue: {
      color: colors.warning,
      fontWeight: "600",
  },

  successValue: {
      color: colors.success,
      fontWeight: "600",
  },

  errorValue: {
      color: colors.error,
      fontWeight: "600",
  },

});