
import { FlatList, Image, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const filmesEmAlta = [
  {
    id: 1,
    title: "Avatar: Fire and Ash",
    image: "https://m.media-amazon.com/images/M/MV5BZDYxY2I1OGMtN2Y4MS00ZmU1LTgyNDAtODA0MzAyYjI0N2Y2XkEyXkFqcGc@._V1_.jpg"
  },

  {
    id: 2,
    title: "Zootopia 2",
    image: "https://ingresso-a.akamaihd.net/prd/img/movie/zootopia-2/3d1848cc-3a3f-4a9d-bfea-62568e4d40f9.webp"
  },

  {
    id: 3,
    title: "Wonka",
    image: "https://m.media-amazon.com/images/M/MV5BYjY0MzcyMTYtZjBmOS00MWYzLWFiNWEtODI3MDEwM2I1OWY5XkEyXkFqcGc@._V1_.jpg"
  },

  {
    id: 4,
    title: "Moana 2",
    image: "https://ingresso-a.akamaihd.net/prd/img/movie/moana-2/3aa3b120-5c35-48fc-b346-d27fe120bccb.webp"
  }
]


const Filmes = [
  {
    id: 1,
    title: "Jurrasic Park",
    image: "https://ingresso-a.akamaihd.net/img/cinema/cartaz/1459-cartaz.jpg"
  },

  {
    id: 2,
    title: "Madagascar 3",
    image: "https://m.media-amazon.com/images/M/MV5BNmZlYWU4MTQtM2ZmNS00NjFjLWFjZDItM2JhODc5MzNmOTVmXkEyXkFqcGc@._V1_.jpg"
  },

  {
    id: 3,
    title: "Enola Holmes",
    image: "https://br.web.img2.acsta.net/pictures/20/08/18/16/25/0872062.jpg"
  },

  {
    id: 4,
    title: "Poderoso Chefinho",
    image: "https://br.web.img2.acsta.net/pictures/16/10/18/16/29/576071.jpg"
  }
]

const Series = [
  {
    id: 1,
    title: "Vis a Vis",
    image: "https://cinema10.com.br/upload/featuredImage.php?url=https%3A%2F%2Fcinema10.com.br%2Fupload%2Fseries%2Fseries_2010_MV5BM2MyNjFhZGYtMmI1ZC00Nzk0LWIwZjktMzMxZTk1YTQ2NWNhXkEyXkFqcGdeQXVyNDQ4NTM2ODE%40._V1_SX715_CR0%2C0%2C715%2C999_AL_.jpg"
  },

  {
    id: 2,
    title: "Wandinha",
    image: "https://recreio.com.br/wp-content/uploads/netflix/pt-br_wed1_main_rain_vertical_27x40_rgb_pre_1.jpg"
  },

  {
    id: 3,
    title: "Never Hone I Ever",
    image: "https://br.web.img3.acsta.net/pictures/20/04/17/09/38/0786301.jpg"
  },

  {
    id: 4,
    title: "The silent sea",
    image: "https://br.web.img3.acsta.net/pictures/21/11/22/16/03/5018878.jpg"
  }
]


export default function Index() {
  return (
    <SafeAreaView style={style.container}>

      <View >
        <Text style={style.mainTitle}>SenaiFlix</Text>
        <Text style={style.welcomeText}>O melhor app para quem ama filme e séries</Text>
      </View>

      <View style={style.section}>
        <Text style={style.sectionTitle}> Filmes em Alta</Text>
        <FlatList
          contentContainerStyle={style.movieList}
          horizontal
          showsHorizontalScrollIndicator={false}      
          data={filmesEmAlta}
          renderItem={(({ item }) => (
            <View style={style.movieItem}>
              <Image style={style.movieImage} source={{ uri: item.image }} />
              <Text style={style.movieTitle}>{item.title}</Text>

            </View>
          ))} >

        </FlatList>
      </View>

      <View style={style.section}>
        <Text style={style.sectionTitle}> Filmes</Text>
        <FlatList
          contentContainerStyle={style.movieList}
          horizontal
          showsHorizontalScrollIndicator={false}      
          data={Filmes}
          renderItem={(({ item }) => (
            <View style={style.movieItem}>
              <Image style={style.movieImage} source={{ uri: item.image }} />
              <Text style={style.movieTitle}>{item.title}</Text>

            </View>
          ))} >

        </FlatList>
      </View>

        <View style={style.section}>
        <Text style={style.sectionTitle}> Séries</Text>
        <FlatList
          contentContainerStyle={style.movieList}
          horizontal
          showsHorizontalScrollIndicator={false}      
          data={Series}
          renderItem={(({ item }) => (
            <View style={style.movieItem}>
              <Image style={style.movieImage} source={{ uri: item.image }} />
              <Text style={style.movieTitle}>{item.title}</Text>

            </View>
          ))} >

        </FlatList>
      </View>


    </SafeAreaView>

  );
}

const style = StyleSheet.create({
  container: {
    paddingTop: 10,
    paddingHorizontal: 15,
    backgroundColor: "#000",
    flex: 1 // ocupa a tela inteira 

  },

  mainTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 15
  },
  welcomeText: {
    color: "#fff",
    fontSize: 14,
    opacity: 0.8,
    marginBottom: 25
  },

  movieImage: {
    width: 120,
    height: 180,
    borderRadius: 8,
  },

  movieTitle: {
    color: "#5C5B5B",
    marginTop: 5,
    fontSize: 12,
    fontWeight: 600,
    flexWrap: "wrap"

  },
  sectionTitle: {
    color: "#e5e5e5",
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 10

  },

  movieList: {
    gap: 15
  },

  movieItem: {
    width: 120
  },

  section: {
    marginBottom: 30
  }




})