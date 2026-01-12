import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from './screen/HomeScreen';
import DashboardScreen from './Drawer/DashboardScreen';
import SettingsScreen from './Drawer/SettingsScreen';

    const Tab= createBottomTabNavigator()

    export default function App() {
        return(
            <NavigationContainer>
                <Tab.Navigator>
                    <Tab.Screen name="Dashboard" component={DashboardScreen}/>
                    <Tab.Screen name="Settings" component={SettingsScreen}/>
                    <Tab.Screen name="Home" component={HomeScreen}/>
                </Tab.Navigator>
            </NavigationContainer>
        )
    }