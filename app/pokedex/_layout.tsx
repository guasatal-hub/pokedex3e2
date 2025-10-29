import { Stack } from "expo-router";

const Homelayout = () =>{
    return (
    <Stack>
    <Stack.Screen name="Home" options={{title:"pokedex"}}/>
    <Stack.Screen name="Kanto" options={{}}/>
    
    </Stack>

    )
}
export default Homelayout;