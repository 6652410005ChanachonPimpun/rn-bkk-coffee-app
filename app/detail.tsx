import * as Linking from "expo-linking";
import { useLocalSearchParams } from "expo-router";
import React from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import MapView, { Marker } from "react-native-maps";

export default function Detail() {
  //สร้างตัวแปรเก็บข้อมูลจากหน้า home
  const params = useLocalSearchParams();

  //ฟังชั่นสำหรับแปโทรศัพท์
  const handleCalApp = () => {
    const phoneNumber = params.phone as string;
    const url = `tel:${phoneNumber}`;
    Linking.openURL(url);
  };
  //ฟังชั่นเปิดแผนที่
  const handleOpenMapApp = () => {
    //สร้างตัวแปรเปิด google map
    const googleMap = `https://www.google.com/?q=${params.latitude},${params.longitude}`;
    //สร้างตัวแปรเปิด applemap
    const appleMap = `้https://maps.apple.com/?q=${params.name}?&ll=${params.longitude},${params.latitude}`;
    //ตรวจสอบการเปิด google หรือ apple
    Linking.canOpenURL(googleMap).then((supported) => {
      if (supported) {
        Linking.openURL(googleMap);
      } else {
        Linking.openURL(appleMap);
      }
    });
  };

  return (
    <ScrollView style={{ flex: 1 }}>
      <Image
        source={{ uri: params.image_url as string }}
        style={{ width: "100%", height: 200 }}
      />
      {/* แสดงข้อมูลรายละเอียดชองร้านกาแฟ */}
      <View style={{ padding: 10, gap: 10 }}>
        <Text style={{ fontFamily: "Kanit_700Bold", fontSize: 20 }}>
          {params.name as string}
        </Text>
        <Text
          style={{
            fontFamily: "Kanit_400Regular",
            fontSize: 16,
            color: "#888",
          }}
        >
          {params.district as string}
        </Text>
        <Text style={{ fontFamily: "Kanit_400Regular", fontSize: 16 }}>
          {params.description as string}
        </Text>
        <TouchableOpacity
          onPress={handleCalApp}
          style={{
            marginTop: 10,
            paddingVertical: 10,
            backgroundColor: "#14ab2d",
            borderRadius: 5,
            alignItems: "center",
          }}
        >
          <Text>☎ {params.phone as string}</Text>
        </TouchableOpacity>
        <Text style={{ fontFamily: "Kanit_700Bold", fontSize: 20 }}>
          แผนที่ร้าน
        </Text>
        <MapView
          style={{ width: "100%", height: 200 }}
          initialRegion={{
            latitude: parseFloat(params.latitude as string),
            longitude: parseFloat(params.longitude as string),
            latitudeDelta: 0.0922,
            longitudeDelta: 0.0421,
          }}
        />
        <Marker
          coordinate={{
            latitude: parseFloat(params.latitude as string),
            longitude: parseFloat(params.longitude as string),
          }}
          title={params.name as string}
          description={params.district as string}
          onPress={handleOpenMapApp}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({});
