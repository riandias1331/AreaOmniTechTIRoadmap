import javax.swing.*;

public class App {
    public static void main(String[] args) throws Exception {
        int LarguraBorde = 360;
        int AlturaBorde = 640;

        JFrame frame = new JFrame("Flappy Bird");
        frame.setVisible(true);
        frame.setSize(LarguraBorde, AlturaBorde);
        frame.setLocationRelativeTo(null);
        frame.setResizable(false);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);

    }
}
